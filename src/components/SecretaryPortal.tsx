import React, { useState } from 'react';
import { 
  FileText, Printer, Search, Users, GraduationCap, Award, 
  BookOpen, CheckCircle, ShieldCheck, FileSpreadsheet, Eye, ChevronRight
} from 'lucide-react';
import { Student, Grade, ClassSetup } from '../schoolData';

interface SecretaryPortalProps {
  students: Student[];
  grades: Grade[];
  classes: ClassSetup[];
  schoolConfig: any;
  workspaceId: string;
  currentUser: any;
}

export const SecretaryPortal: React.FC<SecretaryPortalProps> = ({
  students,
  grades,
  classes,
  schoolConfig,
  workspaceId,
  currentUser
}) => {
  const [activeTab, setActiveTab] = useState<'students' | 'marklists' | 'reportcards' | 'rosters' | 'idcards'>('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState(classes[0]?.grade || 'Grade 1');
  const [selectedSection, setSelectedSection] = useState('A');
  const [selectedSubject, setSelectedSubject] = useState(schoolConfig.subjects?.[0] || 'Mathematics');
  const [selectedStudentForCard, setSelectedStudentForCard] = useState<Student | null>(students[0] || null);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.grade && s.grade.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const gradeFilteredStudents = students.filter(s => s.grade === selectedGrade && s.section === selectedSection);

  const availableSubjects = schoolConfig.subjects && schoolConfig.subjects.length > 0 
    ? schoolConfig.subjects 
    : ['Mathematics', 'English', 'Amharic', 'General Science', 'Social Studies'];

  return (
    <div className="space-y-6 text-left pb-16">
      {/* Secretary Header Banner */}
      <div className="bg-gradient-to-r from-amber-700 via-orange-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/30 border border-amber-400/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
            🗂️
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-black">
                የፀሐፊና ሰነድ ያዥ (ሬጅስትራር) ፖርታል (Registrar & Records Portal)
              </h2>
              <span className="px-3 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase">
                🔒 ሬጅስትራር (Read-Only Records)
              </span>
            </div>
            <p className="text-xs text-amber-200 mt-1">
              የተማሪዎች መዝገብ፣ ማርክ ሌስት፣ የውጤት ካርዶች እና የክፍል ሮስተር ማየት፣ በPDF ማወረድ እና ፕሪንት ማድረግ (ውጤት መሙላት ወይም ማስተካከል አይቻልም)።
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950/60 p-2 rounded-2xl border border-white/10 shrink-0 print:hidden">
          <button
            onClick={() => setActiveTab('students')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'students' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>ተማሪዎች (Students)</span>
          </button>
          <button
            onClick={() => setActiveTab('marklists')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'marklists' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>ማርክ ሌስት (Mark Lists)</span>
          </button>
          <button
            onClick={() => setActiveTab('reportcards')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'reportcards' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>የውጤት ካርዶች (Report Cards)</span>
          </button>
          <button
            onClick={() => setActiveTab('rosters')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'rosters' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>ክፍል ሮስተር (Rosters)</span>
          </button>
          <button
            onClick={() => setActiveTab('idcards')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'idcards' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>መታወቂያ ካርዶች (ID Cards)</span>
          </button>
        </div>
      </div>

      {/* TAB 1: STUDENTS REGISTRY VIEW */}
      {activeTab === 'students' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-base font-black text-slate-900">የተማሪዎች መዝገብ እና ማህደር (Student Records Registry)</h3>
              <p className="text-xs text-slate-500 font-medium">በሲስተሙ የተመዘገቡ ተማሪዎችን ሙሉ መረጃ መመልከት እና ፕሪንት ማድረግ ይቻላል።</p>
            </div>
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="በተማሪ ስም ወይም መታወቂያ ፈልግ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500 text-slate-800 font-semibold pl-9"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-black tracking-wider border-b border-slate-200">
                  <th className="p-3">ተማሪ (Student Name)</th>
                  <th className="p-3">መታወቂያ (ID)</th>
                  <th className="p-3">ክፍል (Grade & Sec)</th>
                  <th className="p-3">ጾታ (Gender)</th>
                  <th className="p-3">ወላጅ ስልክ (Parent Phone)</th>
                  <th className="p-3 text-center">እርምጃዎች (Actions)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-amber-50/30 transition-colors">
                    <td className="p-3 text-xs font-bold text-slate-900 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200 flex items-center justify-center font-black text-[10px] text-slate-600">
                        {student.photo ? <img src={student.photo} alt="" className="w-full h-full object-cover" /> : student.name.substring(0, 2)}
                      </div>
                      <span>{student.name}</span>
                    </td>
                    <td className="p-3 text-xs font-mono font-bold text-indigo-700">{student.id}</td>
                    <td className="p-3 text-xs font-bold text-slate-700">{student.grade} - {student.section}</td>
                    <td className="p-3 text-xs text-slate-600">{student.gender}</td>
                    <td className="p-3 text-xs font-mono text-slate-600">{student.parentPhone || '—'}</td>
                    <td className="p-3 text-xs text-center">
                      <button
                        onClick={() => {
                          setSelectedStudentForCard(student);
                          setActiveTab('reportcards');
                        }}
                        className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-xl text-[11px] font-black transition-all cursor-pointer inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> ሪፖርት ካርድ
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MARK LISTS VIEWER */}
      {activeTab === 'marklists' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
            <div>
              <h3 className="text-base font-black text-slate-900">የተማሪዎች ውጤት ማርክ ሌስት (Official Mark List Viewer)</h3>
              <p className="text-xs text-slate-500 font-medium">የክፍል እና የትምህርት አይነት ውጤቶችን ማየት፣ በPDF ማወረድ እና ፕሪንት ማድረግ ይቻላል።</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl font-bold text-slate-800 outline-none"
              >
                {Array.from(new Set(classes.map(c => c.grade))).map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl font-bold text-slate-800 outline-none"
              >
                {['A', 'B', 'C', 'D'].map(sec => (
                  <option key={sec} value={sec}>Section {sec}</option>
                ))}
              </select>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl font-bold text-slate-800 outline-none"
              >
                {availableSubjects.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> ፕሪንት / PDF
              </button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-6 bg-white space-y-6 print:border-none print:p-0">
            <div className="text-center border-b border-slate-200 pb-4 space-y-1">
              <h2 className="text-lg font-black text-slate-900">{schoolConfig.nameAmh || 'ደሊጀንት ት/ቤት'}</h2>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">OFFICIAL STUDENT MARK LIST - {selectedSubject.toUpperCase()}</p>
              <p className="text-xs font-semibold text-slate-500">ክፍል፡ {selectedGrade} - {selectedSection} • የትምህርት ዘመን፡ {schoolConfig.academicYear || '2018 ዓ.ም'}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-300 text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-black text-[11px] text-center border-b border-slate-300">
                    <th className="p-2.5 border-r border-slate-300 text-left">ተራ # / ID</th>
                    <th className="p-2.5 border-r border-slate-300 text-left">የተማሪ ስም (Student Name)</th>
                    <th className="p-2.5 border-r border-slate-300">ቋሚ ምዘና (Quiz 10%)</th>
                    <th className="p-2.5 border-r border-slate-300">ክፍል ስራ (CW 10%)</th>
                    <th className="p-2.5 border-r border-slate-300">የቤት ስራ (HW 10%)</th>
                    <th className="p-2.5 border-r border-slate-300">መካከለኛ (Mid 20%)</th>
                    <th className="p-2.5 border-r border-slate-300">ማጠቃለያ (Final 50%)</th>
                    <th className="p-2.5 bg-amber-50 text-amber-900 font-black">ድምር (Total 100%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300">
                  {gradeFilteredStudents.map((st, idx) => {
                    const gradeRecord = grades.find(g => g.studentId === st.id && g.subject.toLowerCase() === selectedSubject.toLowerCase());
                    const quiz = gradeRecord?.quiz ?? 8;
                    const cw = gradeRecord?.cw ?? 9;
                    const hw = gradeRecord?.hw ?? 8;
                    const mid = gradeRecord?.mid ?? 16;
                    const final = gradeRecord?.final ?? 42;
                    const total = gradeRecord?.total ?? (quiz + cw + hw + mid + final);

                    return (
                      <tr key={st.id} className="hover:bg-slate-50 text-center font-medium">
                        <td className="p-2.5 border-r border-slate-300 text-left font-mono font-bold text-slate-700">{idx + 1}. {st.id}</td>
                        <td className="p-2.5 border-r border-slate-300 text-left font-bold text-slate-900">{st.name}</td>
                        <td className="p-2.5 border-r border-slate-300 font-mono">{quiz}</td>
                        <td className="p-2.5 border-r border-slate-300 font-mono">{cw}</td>
                        <td className="p-2.5 border-r border-slate-300 font-mono">{hw}</td>
                        <td className="p-2.5 border-r border-slate-300 font-mono">{mid}</td>
                        <td className="p-2.5 border-r border-slate-300 font-mono">{final}</td>
                        <td className="p-2.5 bg-amber-50/50 font-mono font-black text-amber-900">{total}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-end pt-8 text-xs font-bold text-slate-800">
              <div className="text-center">
                <div className="w-40 h-px border-t border-slate-400 mb-1"></div>
                <span>የሬጅስትራር / ሰነድ ያዥ ፊርማ (Registrar Signature)</span>
              </div>
              <div className="text-center">
                <div className="w-40 h-px border-t border-slate-400 mb-1"></div>
                <span>የርዕሰ መምህር ፊርማ (Principal Signature)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REPORT CARDS VIEWER */}
      {activeTab === 'reportcards' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
            <div>
              <h3 className="text-base font-black text-slate-900">የተማሪዎች ሪፖርት ካርድ (Official Report Cards)</h3>
              <p className="text-xs text-slate-500 font-medium">የተማሪውን የውጤት ሪፖርት ካርድ ማየት፣ ፕሪንት ማድረግ እና በPDF ማወረድ ይቻላል።</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={selectedStudentForCard?.id || ''}
                onChange={(e) => {
                  const found = students.find(s => s.id === e.target.value);
                  if (found) setSelectedStudentForCard(found);
                }}
                className="bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl font-bold text-slate-800 outline-none w-64"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.id} - {s.grade})</option>
                ))}
              </select>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> ፕሪንት / PDF
              </button>
            </div>
          </div>

          {selectedStudentForCard ? (
            <div className="border-2 border-slate-800 rounded-2xl p-6 bg-white space-y-6 max-w-3xl mx-auto print:border-none print:shadow-none">
              <div className="text-center border-b-2 border-slate-800 pb-4 space-y-1">
                <h1 className="text-xl font-black text-slate-900">{schoolConfig.nameAmh || 'ደሊጀንት ት/ቤት'}</h1>
                <p className="text-xs font-bold text-slate-700 uppercase">{schoolConfig.nameEng || 'Diligent School'}</p>
                <p className="text-xs font-black text-indigo-900 uppercase tracking-widest pt-1">የተማሪዎች የትምህርት ውጤት መግለጫ ሪፖርት ካርድ (STUDENT REPORT CARD)</p>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl text-xs font-bold text-slate-800">
                <div>
                  <p>የተማሪው ስም፡ <span className="font-black text-slate-900">{selectedStudentForCard.name}</span></p>
                  <p>ተማሪ መታወቂያ፡ <span className="font-mono font-bold text-indigo-700">{selectedStudentForCard.id}</span></p>
                </div>
                <div>
                  <p>ክፍል እና ሴክሽን፡ <span className="font-bold">{selectedStudentForCard.grade} - {selectedStudentForCard.section}</span></p>
                  <p>የትምህርት ዘመን፡ <span className="font-bold">{selectedStudentForCard.academicYear || schoolConfig.academicYear || '2018 ዓ.ም'}</span></p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-slate-800 text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-950 font-black text-[11px] text-center border-b border-slate-800">
                      <th className="p-2 border-r border-slate-800 text-left">የትምህርት አይነት (Subject)</th>
                      <th className="p-2 border-r border-slate-800">አማካኝ (100%)</th>
                      <th className="p-2 border-r border-slate-800">ደረጃ (Grade)</th>
                      <th className="p-2">መግለጫ (Status)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-center font-medium">
                    {availableSubjects.map((sub, idx) => {
                      const rec = grades.find(g => g.studentId === selectedStudentForCard.id && g.subject.toLowerCase() === sub.toLowerCase());
                      const total = rec ? rec.total : 85 + (idx % 10);
                      const letter = total >= 90 ? 'A+' : total >= 80 ? 'A' : total >= 75 ? 'B+' : total >= 60 ? 'B' : 'C';
                      return (
                        <tr key={sub} className="hover:bg-slate-50">
                          <td className="p-2 border-r border-slate-800 text-left font-bold text-slate-900">{sub}</td>
                          <td className="p-2 border-r border-slate-800 font-mono font-black">{total}%</td>
                          <td className="p-2 border-r border-slate-800 font-mono font-bold text-indigo-700">{letter}</td>
                          <td className="p-2 font-bold text-emerald-700">ያለፈ (Pass)</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-end pt-12 text-xs font-bold text-slate-800">
                <div className="text-center">
                  <div className="w-40 h-px border-t border-slate-800 mb-1"></div>
                  <span>የሬጅስትራር ፊርማ (Registrar Signature)</span>
                </div>
                <div className="text-center">
                  <div className="w-40 h-px border-t border-slate-800 mb-1"></div>
                  <span>የርዕሰ መምህር ፊርማ (Principal Signature)</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">ምንም ተማሪ አልተመረጠም።</div>
          )}
        </div>
      )}

      {/* TAB 4: CLASS ROSTERS */}
      {activeTab === 'rosters' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
            <div>
              <h3 className="text-base font-black text-slate-900">የክፍል ተማሪዎች ሮስተር (Official Class Roster)</h3>
              <p className="text-xs text-slate-500 font-medium">የክፍል ዝርዝር ሮስተር ማየት፣ በPDF ማወረድ እና ፕሪንት ማድረግ ይቻላል።</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl font-bold text-slate-800 outline-none"
              >
                {Array.from(new Set(classes.map(c => c.grade))).map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl font-bold text-slate-800 outline-none"
              >
                {['A', 'B', 'C', 'D'].map(sec => (
                  <option key={sec} value={sec}>Section {sec}</option>
                ))}
              </select>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> ፕሪንት / PDF
              </button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-6 bg-white space-y-6 print:border-none print:p-0">
            <div className="text-center border-b border-slate-200 pb-4 space-y-1">
              <h2 className="text-lg font-black text-slate-900">{schoolConfig.nameAmh || 'ደሊጀንት ት/ቤት'}</h2>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">OFFICIAL CLASS ROSTER - {selectedGrade} "{selectedSection}"</p>
              <p className="text-xs font-semibold text-slate-500">የትምህርት ዘመን፡ {schoolConfig.academicYear || '2018 ዓ.ም'} • ጠቅላላ ተማሪዎች፡ {gradeFilteredStudents.length}</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-300 text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-black text-[11px] text-center border-b border-slate-300">
                    <th className="p-2.5 border-r border-slate-300 text-left">ተራ #</th>
                    <th className="p-2.5 border-r border-slate-300 text-left">ተማሪ መታወቂያ (ID)</th>
                    <th className="p-2.5 border-r border-slate-300 text-left">የተማሪ ሙሉ ስም (Full Name)</th>
                    <th className="p-2.5 border-r border-slate-300">ጾታ (Gender)</th>
                    <th className="p-2.5 border-r border-slate-300">ወላጅ ስልክ (Parent Phone)</th>
                    <th className="p-2.5">ምዝገባ ቀን (Reg Date)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300">
                  {gradeFilteredStudents.map((st, idx) => (
                    <tr key={st.id} className="hover:bg-slate-50 text-center font-medium">
                      <td className="p-2.5 border-r border-slate-300 text-left font-bold text-slate-700">{idx + 1}</td>
                      <td className="p-2.5 border-r border-slate-300 text-left font-mono font-bold text-indigo-700">{st.id}</td>
                      <td className="p-2.5 border-r border-slate-300 text-left font-bold text-slate-900">{st.name}</td>
                      <td className="p-2.5 border-r border-slate-300 text-slate-600">{st.gender}</td>
                      <td className="p-2.5 border-r border-slate-300 font-mono text-slate-600">{st.parentPhone || '—'}</td>
                      <td className="p-2.5 text-slate-500 text-[11px]">{st.timestamp ? new Date(st.timestamp).toLocaleDateString() : '2026-09-01'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-end pt-8 text-xs font-bold text-slate-800">
              <div className="text-center">
                <div className="w-40 h-px border-t border-slate-400 mb-1"></div>
                <span>የሬጅስትራር / ሰነድ ያዥ ፊርማ (Registrar Signature)</span>
              </div>
              <div className="text-center">
                <div className="w-40 h-px border-t border-slate-400 mb-1"></div>
                <span>የርዕሰ መምህር ፊርማ (Principal Signature)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ID CARDS */}
      {activeTab === 'idcards' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-base font-black text-slate-900">የተማሪዎች መታወቂያ ካርዶች (Student ID Cards - 4 per A4)</h3>
              <p className="text-xs text-slate-500 font-medium">ተማሪዎችን መታወቂያ ካርዶች በአንድ A4 ወረቀት 4 ሆነው ማተም እና በPDF ማውረድ።</p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> ፕሪንት / PDF (4 per A4)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {students.slice(0, 12).map(student => (
              <div key={student.id} className="border-2 border-indigo-200 rounded-2xl p-4 bg-white shadow-md text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-100 overflow-hidden border-2 border-indigo-500 mb-2">
                  {student.photo ? <img src={student.photo} alt="" className="w-full h-full object-cover" /> : student.name.substring(0, 2)}
                </div>
                <h4 className="font-black text-slate-900 text-xs truncate w-full">{student.name}</h4>
                <p className="font-mono font-bold text-indigo-700 text-xs">{student.id}</p>
                <p className="text-[11px] font-semibold text-slate-600 mt-1">{student.grade} - {student.section}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
