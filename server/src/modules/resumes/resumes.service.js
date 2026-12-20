import PDFDocument from 'pdfkit';
import { ApiError } from '../../utils/ApiError.js';
import {
  createOwnedResource,
  deleteOwnedResource,
  listOwnedResources,
  updateOwnedResource,
} from '../../utils/ownedCrudService.js';
import { Resume } from './resume.model.js';
import { UserProfile } from '../profile/profile.model.js';
import { Education } from '../education/education.model.js';
import { Experience } from '../experience/experience.model.js';
import { Skill } from '../skills/skill.model.js';
import { Project } from '../projects/project.model.js';

export async function listResumes(userId, query) {
  return listOwnedResources(Resume, userId, query, { updatedAt: -1 });
}

export async function createResume(userId, data) {
  return createOwnedResource(Resume, userId, data);
}

export async function updateResume(userId, id, data) {
  return updateOwnedResource(Resume, userId, id, data, 'Resume');
}

export async function deleteResume(userId, id) {
  return deleteOwnedResource(Resume, userId, id, 'Resume');
}

function formatDateRange(startDate, endDate, isCurrent) {
  const start = startDate ? new Date(startDate).toISOString().slice(0, 7) : '';
  const end = isCurrent ? 'Present' : endDate ? new Date(endDate).toISOString().slice(0, 7) : '';
  return [start, end].filter(Boolean).join(' - ');
}

export async function generateResumePdfBuffer(userId, resumeId) {
  const resume = await Resume.findOne({ _id: resumeId, user: userId });
  if (!resume) {
    throw new ApiError(404, 'Resume not found');
  }

  const [profile, educationList, experienceList, skillList, projectList] = await Promise.all([
    UserProfile.findOne({ user: userId }),
    resume.selectedEducationIds?.length
      ? Education.find({ _id: { $in: resume.selectedEducationIds }, user: userId }).sort({ startDate: -1 })
      : Education.find({ user: userId }).sort({ startDate: -1 }).limit(5),
    resume.selectedExperienceIds?.length
      ? Experience.find({ _id: { $in: resume.selectedExperienceIds }, user: userId }).sort({ startDate: -1 })
      : Experience.find({ user: userId }).sort({ startDate: -1 }).limit(6),
    resume.selectedSkillIds?.length
      ? Skill.find({ _id: { $in: resume.selectedSkillIds }, user: userId }).sort({ displayOrder: 1 })
      : Skill.find({ user: userId }).sort({ displayOrder: 1 }).limit(20),
    resume.selectedProjectIds?.length
      ? Project.find({ _id: { $in: resume.selectedProjectIds }, user: userId }).sort({ isFeatured: -1 })
      : Project.find({ user: userId }).sort({ isFeatured: -1 }).limit(4),
  ]);

  const accentColor =
    resume.template === 'modern'
      ? '#4f46e5'
      : resume.template === 'executive'
        ? '#0f172a'
        : '#1e293b';

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 48, size: 'A4' });
    const chunks = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve({ buffer: Buffer.concat(chunks), title: resume.title }));
    doc.on('error', reject);

    // Header
    doc.fontSize(22).fillColor(accentColor).text(profile?.fullName || 'PortfolioHub Resume');
    if (profile?.professionalTitle) {
      doc.fontSize(12).fillColor('#475569').text(profile.professionalTitle);
    }

    const contactParts = [
      profile?.location,
      profile?.emailVisible && profile?.publicEmail ? profile.publicEmail : null,
      profile?.website,
    ].filter(Boolean);

    if (contactParts.length > 0) {
      doc.moveDown(0.3).fontSize(9.5).fillColor('#64748b').text(contactParts.join('  |  '));
    }

    doc.moveDown(0.8);

    const drawSectionHeading = (label) => {
      doc.fontSize(12).fillColor(accentColor).text(label.toUpperCase());
      doc.moveTo(48, doc.y + 2).lineTo(547, doc.y + 2).strokeColor('#cbd5e1').stroke();
      doc.moveDown(0.5);
    };

    const summaryText = resume.summary || profile?.bio;
    if (summaryText) {
      drawSectionHeading('Summary');
      doc.fontSize(10).fillColor('#1e293b').text(summaryText, { lineGap: 2 });
      doc.moveDown(0.8);
    }

    if (experienceList.length > 0) {
      drawSectionHeading('Experience');
      for (const exp of experienceList) {
        doc
          .fontSize(10.5)
          .fillColor('#0f172a')
          .text(`${exp.position} — ${exp.company}`, { continued: false });
        doc
          .fontSize(9)
          .fillColor('#64748b')
          .text(
            `${formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}${
              exp.location ? ` | ${exp.location}` : ''
            }`,
          );
        if (exp.description) {
          doc.fontSize(9.5).fillColor('#334155').text(exp.description, { lineGap: 1.5 });
        }
        doc.moveDown(0.5);
      }
      doc.moveDown(0.3);
    }

    if (educationList.length > 0) {
      drawSectionHeading('Education');
      for (const edu of educationList) {
        doc
          .fontSize(10.5)
          .fillColor('#0f172a')
          .text(`${edu.degree}${edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}`);
        doc
          .fontSize(9)
          .fillColor('#64748b')
          .text(`${edu.institution} | ${formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}`);
        if (edu.description) {
          doc.fontSize(9.5).fillColor('#334155').text(edu.description);
        }
        doc.moveDown(0.4);
      }
      doc.moveDown(0.3);
    }

    if (skillList.length > 0) {
      drawSectionHeading('Skills');
      doc
        .fontSize(9.5)
        .fillColor('#1e293b')
        .text(skillList.map((s) => `${s.name} (${s.proficiencyLevel})`).join('  •  '));
      doc.moveDown(0.8);
    }

    if (projectList.length > 0) {
      drawSectionHeading('Projects');
      for (const proj of projectList) {
        doc.fontSize(10.5).fillColor('#0f172a').text(proj.title);
        if (proj.technologies?.length) {
          doc.fontSize(8.5).fillColor('#64748b').text(proj.technologies.join(', '));
        }
        if (proj.description) {
          doc.fontSize(9.5).fillColor('#334155').text(proj.description);
        }
        doc.moveDown(0.4);
      }
    }

    for (const sec of resume.customSections || []) {
      drawSectionHeading(sec.title);
      for (const item of sec.items || []) {
        doc.fontSize(9.5).fillColor('#1e293b').text(`• ${item}`);
      }
      doc.moveDown(0.5);
    }

    doc.end();
  });
}
