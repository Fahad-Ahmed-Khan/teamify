/** @format */
import path from 'path';
import fs from 'fs';
import PDFDocument from 'pdfkit';
import { PopulatedContract } from '../types/contracts';

export const generateContractPdf = async (
  contract: PopulatedContract,
): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Document setup with professional margins
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50,
      bufferPages: true,
      lang: 'en-US',
      info: {
        Title: `${contract.startupId?.title} ${contract.templateType} Agreement`,
        Author: 'Teamify Contract System',
        Creator: 'Teamify',
      },
    });

    // File paths
    const fileName = `contract_${contract._id}_v${contract.__v}.pdf`;
    const filePath = path.join(__dirname, `../../temp/${fileName}`);
    const writeStream = fs.createWriteStream(filePath);
    doc.pipe(writeStream);

    // =====================
    // HEADER SECTION
    // =====================
    // Watermark for draft status
    if (contract.status !== 'signed') {
      doc
        .opacity(0.1)
        .fontSize(60)
        .text(contract.status.toUpperCase(), 50, 280, {
          width: 500,
          align: 'center',
        })
        .opacity(1);
    }

    // Company header
    doc
      .fillColor('#2C3E50')
      .fontSize(24)
      .font('Helvetica-Bold')
      .text(contract.startupId?.title || 'CONTRACT AGREEMENT', {
        align: 'center',
        underline: true,
      })
      .moveDown(0.5);

    // Contract metadata
    doc
      .fillColor('#555555')
      .fontSize(10)
      .font('Helvetica')
      .text(`Agreement #: ${contract._id.toString().toUpperCase()}`, {
        align: 'left',
      })
      .text(
        `Effective Date: ${new Date(contract.createdAt).toLocaleDateString(
          'en-US',
          {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          },
        )}`,
        {
          align: 'right',
        },
      )
      .moveDown(1.5);

    // =====================
    // PARTIES SECTION
    // =====================
    doc
      .fillColor('#34495E')
      .fontSize(14)
      .font('Helvetica-Bold')
      .text('1. PARTIES', { underline: true })
      .moveDown(0.8);

    // Two-column layout for parties
    const col1 = 50;
    const col2 = 300;
    const lineHeight = 20;

    // Founder details
    doc
      .fillColor('#2C3E50')
      .fontSize(12)
      .font('Helvetica-Bold')
      .text('FOUNDER:', col1, doc.y)
      .fillColor('#333333')
      .font('Helvetica')
      .text(contract.founder.fullName, col1 + 65, doc.y - 5)
      .text(
        `Title: CEO, ${contract.startupId?.title}`,
        col1,
        doc.y + lineHeight,
      )
      .text(`Email: ${contract.founder.email}`, col1, doc.y + lineHeight);

    // Skiller details
    doc
      .fillColor('#2C3E50')
      .font('Helvetica-Bold')
      .text('SKILLER:', col2, doc.y - 2 * lineHeight)
      .fillColor('#333333')
      .font('Helvetica')
      .text(contract.skiller.fullName, col2 + 60, doc.y - 2 * lineHeight)
      .text(`Email: ${contract.skiller.email}`, col2, doc.y);

    doc.moveDown(2.5);

    // =====================
    // TERMS SECTION
    // =====================
    doc
      .fillColor('#34495E')
      .fontSize(14)
      .font('Helvetica-Bold')
      .text('2. TERMS & CONDITIONS', { underline: true })
      .moveDown(0.8);

    // Professional term boxes
    const drawTermBox = (title: string, content: string) => {
      const y = doc.y;
      doc
        .fillColor('#F8F9FA')
        .rect(50, y, 500, 30)
        .fill()
        .fillColor('#2C3E50')
        .font('Helvetica-Bold')
        .text(title, 60, y + 8)
        .fillColor('#333333')
        .font('Helvetica')
        .text(content, 60, y + 35);
      doc.moveDown(3);
    };

    switch (contract.templateType) {
      case 'equity':
        drawTermBox(
          'EQUITY GRANT',
          `The Founder grants the Skiller ${contract.terms.equityPercent}% equity interest in ${contract.startupId?.title}, subject to a ${contract.terms.vestingMonths}-month vesting schedule with a 6-month cliff.`,
        );
        drawTermBox(
          'INTELLECTUAL PROPERTY',
          contract.terms.ipClause
            ? 'All work product created by Skiller shall be the exclusive property of the Company.'
            : 'Intellectual property rights remain with the creator unless otherwise specified.',
        );
        break;

      case 'revenue':
        drawTermBox(
          'REVENUE SHARING',
          `Skiller shall receive ${contract.terms.revenueShare}% of net revenue, paid ${contract.terms.revenueShare} after exceeding in revenue.`,
        );
        break;

      default:
        drawTermBox(
          'TERMS',
          Object.entries(contract.terms)
            .map(([key, val]) => `• ${key}: ${val}`)
            .join('\n'),
        );
    }

    // =====================
    // SIGNATURE SECTION
    // =====================
    doc
      .addPage()
      .fillColor('#34495E')
      .fontSize(14)
      .font('Helvetica-Bold')
      .text('3. EXECUTION', { underline: true })
      .moveDown(1.5);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const drawSignatureBlock = (label: string, user: any, signedAt?: Date) => {
      const y = doc.y;
      doc
        .fillColor('#2C3E50')
        .fontSize(12)
        .text(`${label}:`, 50, y)
        .moveDown(0.8)
        .fillColor('#333333')
        .text('________________________', 50, doc.y)
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
        .text(user.fullName, 50, doc.y + 5)
        .text(
          signedAt
            ? `Signed: ${signedAt.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}`
            : 'Pending Signature',
          50,
          doc.y + 5,
        );
      doc.moveDown(3);
    };

    drawSignatureBlock('FOUNDER', contract.founder, contract.founderSignedAt);
    drawSignatureBlock('SKILLER', contract.skiller, contract.skillerSignedAt);

    // =====================
    // FOOTER
    // =====================
    const footerY = doc.page.height - 40;
    doc
      .fillColor('#7F8C8D')
      .fontSize(8)
      .text(
        `Confidential - Property of ${contract.startupId?.title}`,
        50,
        footerY,
      )
      .text('Page 2 of 2', 500, footerY, { align: 'right' });

    // Finalize document
    doc.end();

    writeStream.on('finish', () => resolve(`/contracts/${fileName}`));
    writeStream.on('error', reject);
  });
};
