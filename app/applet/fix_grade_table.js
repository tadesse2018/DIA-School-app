const fs = require('fs');
const filePath = 'src/components/GradeTrackerSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const oldThead = `                           <th className="p-3 text-center">QUIZ ({quizMax})</th>
                           <th className="p-3 text-center">CW ({cwMax})</th>
                           <th className="p-3 text-center">HW ({hwMax})</th>
                           <th className="p-3 text-center">GW ({gwMax})</th>
                           <th className="p-3 text-center">PW ({pwMax})</th>
                           <th className="p-3 text-center">CP ({cpMax})</th>
                           <th className="p-3 text-center">MEXAM ({mexamMax})</th>
                           <th className="p-3 text-center">FEXAM ({fexamMax})</th>`;

const newThead = `                           {getSubjectAssessmentsList().map((ass: any) => (
                             <th key={ass.id} className="p-3 text-center">{ass.name} ({ass.maxMark})</th>
                           ))}`;

if (content.includes(oldThead)) {
  content = content.replace(oldThead, newThead);
  console.log('Successfully replaced thead!');
} else {
  console.log('Warning: oldThead not found exactly.');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Done script execution.');
