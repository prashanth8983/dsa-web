import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { load } from 'cheerio';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');
const starterHtmlPath = path.join(projectRoot, 'starter.html');
const outputJsonPath = path.join(projectRoot, 'public', 'questions.json');

function extractQuestionsFromStarterHtml(htmlString) {
  const $ = load(htmlString);
  const patternSections = [];

  $('.pattern-section').each((_, sectionEl) => {
    const section = $(sectionEl);
    const title = section.find('.pattern-title').first().text().trim();

    const questions = [];
    section.find('tbody tr').each((__, rowEl) => {
      const cells = $(rowEl).find('td');
      if (cells.length >= 4) {
        const problem = $(cells[0]).text().trim();
        const difficulty = $(cells[1]).text().trim();
        const pattern = $(cells[2]).text().trim();
        const concepts = $(cells[3]).text().trim();
        questions.push({ problem, difficulty, pattern, concepts, patternGroup: title });
      }
    });

    if (title && questions.length > 0) {
      patternSections.push({ title, count: questions.length, questions });
    }
  });

  return patternSections;
}

function main() {
  if (!fs.existsSync(starterHtmlPath)) {
    console.error(`starter.html not found at: ${starterHtmlPath}`);
    process.exit(1);
  }

  const html = fs.readFileSync(starterHtmlPath, 'utf8');
  const data = extractQuestionsFromStarterHtml(html);

  const outputDir = path.dirname(outputJsonPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(outputJsonPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Wrote ${data.length} sections to ${outputJsonPath}`);
}

main();


