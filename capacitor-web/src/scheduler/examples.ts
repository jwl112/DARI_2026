import type {Appointment} from './model';

/** Fictional appointments for the development Supervisor only. */
export function exampleAppointments(language:string):Appointment[]{
 const labels:Record<string,string[]>={
  ko:['신청서 제출','서울출입국·외국인청','법률 상담','지역 지원기관','상담할 질문 목록'],
  en:['Submit application','Seoul Immigration Office','Legal consultation','Local support centre','Questions for the consultation'],
  fr:['Déposer la demande','Service d’immigration de Séoul','Consultation juridique','Centre d’aide local','Questions pour la consultation'],
  ru:['Подача заявления','Иммиграционная служба Сеула','Юридическая консультация','Центр поддержки','Вопросы для консультации'],
  ar:['تقديم الطلب','مكتب الهجرة في سيول','استشارة قانونية','مركز الدعم المحلي','أسئلة للاستشارة'],
  fa:['ارائه درخواست','اداره مهاجرت سئول','مشاوره حقوقی','مرکز حمایت محلی','پرسش‌های مشاوره']
 };
 const [submit,office,consultation,centre,questions]=labels[language]??labels.en;
 return [
  {id:'example-submit-2026-12-04',kind:'submit',title:submit,date:'2026-12-04',time:'10:00',place:office,room:'',origin:'plan',note:'',tasks:['print','sign','identity','photo'].map(id=>({id}))},
  {id:'example-consultation-2026-12-08',kind:'visit',title:consultation,date:'2026-12-08',time:'09:30',place:centre,room:'',origin:'plan',note:'',tasks:[{id:'custom-example-questions',label:questions,done:false}]}
 ];
}
