import type { SourceData, DocSection, ComplianceFinding, GraphNode, GraphLink, ComparisonRow } from '../types'

// ============ CHAT DATA ============

export const sources: Record<number, SourceData> = {
  1: {
    title: 'Кодекс РК «О здоровье народа»',
    meta: ['№360-VI от 07.07.2020', 'Статус: Действующий', 'Последняя редакция: 01.01.2026'],
    text: 'Статья 159. Ограничения в сфере оборота алкогольной продукции\n\n3. Розничная реализация алкогольной продукции запрещается:\n1) в детских, учебных, медицинских организациях и на прилегающих к ним территориях;\n2) в организациях культуры, спорта;\n3) в торговых объектах с 23 часов 00 минут до 08 часов 00 минут следующих суток, за исключением реализации в ресторанах, барах и кафе;\n4) лицам, не достигшим двадцати одного года.',
    related: ['Предпринимательский кодекс, ст.194', 'Закон о рекламе, ст.13', 'Закон о местном самоуправлении, ст.31']
  },
  2: {
    title: 'Опрос МЗ РК, 2024',
    meta: ['Министерство здравоохранения РК', 'Исследование общественного мнения', 'Выборка: 4,200 респондентов'],
    text: 'По данным социологического исследования МЗ РК (2024):\n\n• 67% респондентов поддерживают ужесточение временных ограничений на продажу алкоголя\n• 54% считают текущее ограничение (23:00) недостаточным\n• 71% поддерживают полный запрет продажи алкоголя вблизи учебных заведений',
    related: ['Концепция ЗОЖ РК до 2030', 'Стратегия «Казахстан-2050»']
  },
  3: {
    title: 'Предпринимательский кодекс РК',
    meta: ['№375-V от 29.10.2015', 'Статус: Действующий', 'Последняя редакция: 01.03.2026'],
    text: 'Статья 194. Свобода предпринимательской деятельности и ограничения\n\n1. Каждый имеет право на свободу предпринимательской деятельности, свободное использование своего имущества для любой законной предпринимательской деятельности.\n\n2. Ограничение предпринимательской деятельности допускается только в соответствии с законами РК в целях защиты конституционного строя, охраны общественного порядка, прав и свобод человека, здоровья населения.',
    related: ['Конституция РК, ст.26', 'Гражданский кодекс, ст.10', 'Кодекс о здоровье народа, ст.159']
  }
}

export const comparisonData: ComparisonRow[] = [
  { country: 'Турция', flag: 'TR', restriction: '22:00 — 06:00', year: 2013, effect: '−18% правонарушений', effectType: 'positive' },
  { country: 'Финляндия', flag: 'FI', restriction: '21:00 — 09:00', year: 2018, effect: '−12% ДТП ночью', effectType: 'positive' },
  { country: 'Эстония', flag: 'EE', restriction: '22:00 — 10:00', year: 2017, effect: '−8% продаж', effectType: 'warning' },
  { country: 'Литва', flag: 'LT', restriction: '20:00 — 10:00', year: 2018, effect: '−23% потребления', effectType: 'positive' },
  { country: 'Казахстан', flag: 'KZ', restriction: '23:00 — 08:00', year: 2020, effect: '—', effectType: 'neutral' },
]

// ============ COMPLIANCE DATA ============

export const docSections: DocSection[] = [
  {
    id: 'section-1',
    title: '1. Общие положения',
    content: 'Настоящая Политика определяет порядок обработки персональных данных и меры по обеспечению безопасности персональных данных в ООО «inDrive» (далее — Оператор). Политика разработана в соответствии с требованиями Закона РК «О персональных данных и их защите» от 21 мая 2013 года №94-V.',
    highlight: 'none',
  },
  {
    id: 'section-2',
    title: '2. Цели и правовые основания обработки',
    content: 'Оператор обрабатывает персональные данные в целях исполнения договора с субъектом данных, предоставления услуг платформы, маркетинговых коммуникаций. Согласие субъекта получается при регистрации в приложении путём принятия условий использования.',
    highlight: 'yellow',
    note: 'Формулировка согласия может не соответствовать требованиям ст.8 ЗоПДн о конкретности и информированности согласия.',
  },
  {
    id: 'section-3',
    title: '3. Сроки хранения данных',
    content: 'Персональные данные хранятся в течение периода, необходимого для достижения целей обработки, после чего подлежат уничтожению.',
    highlight: 'yellow',
    note: 'Не указаны конкретные сроки хранения для каждой категории данных.',
  },
  {
    id: 'section-4',
    title: '4. Трансграничная передача данных',
    content: 'Оператор вправе передавать персональные данные на территории иностранных государств для целей исполнения договора с субъектом данных и работы серверной инфраструктуры.',
    highlight: 'red',
    note: 'Критично: отсутствует уведомление уполномоченного органа о трансграничной передаче данных (ст.16, 18 ЗоПДн).',
  },
  {
    id: 'section-5',
    title: '5. Права субъектов данных',
    content: 'Субъект персональных данных имеет право на доступ к своим данным, их изменение, дополнение, блокирование и уничтожение. Запросы принимаются по адресу privacy@indriver.com.',
    highlight: 'none',
  },
  {
    id: 'section-6',
    title: '6. Меры безопасности',
    content: 'Оператор принимает необходимые правовые, организационные и технические меры для защиты персональных данных от несанкционированного доступа. Используется шифрование данных при передаче и хранении.',
    highlight: 'yellow',
    note: 'Не описаны конкретные технические меры защиты, требуемые подзаконными актами.',
  },
]

export const complianceFindings: ComplianceFinding[] = [
  { id: 'f1', severity: 'critical', title: 'Нет уведомления уполномоченного органа', description: 'о трансграничной передаче ПДн', lawRef: 'ст.16, 18 Закона о ПДн', docSectionId: 'section-4' },
  { id: 'f2', severity: 'warning', title: 'Сроки хранения не указаны', description: 'конкретно для каждой категории данных', lawRef: 'ст.16 Закона о ПДн', docSectionId: 'section-3' },
  { id: 'f3', severity: 'warning', title: 'Нечёткое согласие', description: 'условия использования ≠ информированное согласие', lawRef: 'ст.8 Закона о ПДн', docSectionId: 'section-2' },
  { id: 'f4', severity: 'warning', title: 'Технические меры описаны неполно', description: '', lawRef: 'Правила ИБ, п.12-15', docSectionId: 'section-6' },
  { id: 'f5', severity: 'ok', title: 'Цели обработки определены', description: '', lawRef: 'ст.6', docSectionId: 'section-1' },
  { id: 'f6', severity: 'ok', title: 'Права субъектов указаны', description: '', lawRef: 'ст.15', docSectionId: 'section-5' },
  { id: 'f7', severity: 'ok', title: 'Контактные данные оператора', description: '', lawRef: 'ст.14', docSectionId: 'section-1' },
  { id: 'f8', severity: 'ok', title: 'Правовое основание обработки', description: '', lawRef: 'ст.7', docSectionId: 'section-2' },
  { id: 'f9', severity: 'ok', title: 'Категории данных определены', description: '', lawRef: 'ст.6', docSectionId: 'section-1' },
  { id: 'f10', severity: 'ok', title: 'Процедура уничтожения данных', description: '', lawRef: 'ст.16', docSectionId: 'section-3' },
  { id: 'f11', severity: 'ok', title: 'Обязанности оператора', description: '', lawRef: 'ст.14', docSectionId: 'section-1' },
  { id: 'f12', severity: 'ok', title: 'Порядок обращений субъектов', description: '', lawRef: 'ст.15', docSectionId: 'section-5' },
]

// ============ GRAPH DATA ============

export const graphNodes: GraphNode[] = [
  { id: 1, name: 'Кодекс о здоровье народа', short: 'Здоровье', num: '360-VI', year: 2020, links: 8, amendments: 23, conflicts: 1, group: 'codex' },
  { id: 2, name: 'Предпринимательский кодекс', short: 'ПК РК', num: '375-V', year: 2015, links: 12, amendments: 45, conflicts: 1, group: 'codex' },
  { id: 3, name: 'Закон о рекламе', short: 'Реклама', num: '508-II', year: 2003, links: 6, amendments: 18, conflicts: 0, group: 'law' },
  { id: 4, name: 'Закон о госрегулировании торговли', short: 'Торговля', num: '12-III', year: 2004, links: 5, amendments: 11, conflicts: 1, group: 'law' },
  { id: 5, name: 'Налоговый кодекс', short: 'НК РК', num: '120-VI', year: 2017, links: 15, amendments: 108, conflicts: 0, group: 'codex' },
  { id: 6, name: 'Трудовой кодекс', short: 'ТК РК', num: '414-V', year: 2015, links: 9, amendments: 34, conflicts: 1, group: 'codex' },
  { id: 7, name: 'Закон о местном самоуправлении', short: 'МСУ', num: '148-II', year: 2001, links: 4, amendments: 14, conflicts: 0, group: 'law' },
  { id: 8, name: 'Закон о персональных данных', short: 'ПДн', num: '94-V', year: 2013, links: 7, amendments: 9, conflicts: 0, group: 'law' },
  { id: 9, name: 'Закон о СМИ', short: 'СМИ', num: '451-I', year: 1999, links: 5, amendments: 22, conflicts: 0, group: 'law' },
  { id: 10, name: 'Земельный кодекс', short: 'ЗК РК', num: '442-II', year: 2003, links: 8, amendments: 41, conflicts: 1, group: 'codex' },
  { id: 11, name: 'Гражданский кодекс', short: 'ГК РК', num: '268-XIII', year: 1994, links: 14, amendments: 67, conflicts: 0, group: 'codex' },
  { id: 12, name: 'Закон о миграции', short: 'Миграция', num: '477-IV', year: 2011, links: 5, amendments: 12, conflicts: 1, group: 'law' },
  { id: 13, name: 'Закон о лицензировании', short: 'Лицензии', num: '202-V', year: 2014, links: 6, amendments: 19, conflicts: 0, group: 'law' },
  { id: 14, name: 'Экологический кодекс', short: 'ЭК РК', num: '400-VI', year: 2021, links: 7, amendments: 8, conflicts: 0, group: 'codex' },
  { id: 15, name: 'Закон о госзакупках', short: 'Госзакупки', num: '434-V', year: 2015, links: 6, amendments: 27, conflicts: 0, group: 'law' },
]

export const graphLinks: GraphLink[] = [
  { source: 1, target: 3, type: 'ref' },
  { source: 1, target: 7, type: 'ref' },
  { source: 1, target: 2, type: 'conflict' },
  { source: 2, target: 5, type: 'ref' },
  { source: 2, target: 13, type: 'ref' },
  { source: 2, target: 11, type: 'amend' },
  { source: 2, target: 4, type: 'ref' },
  { source: 3, target: 9, type: 'ref' },
  { source: 3, target: 1, type: 'ref' },
  { source: 4, target: 2, type: 'ref' },
  { source: 10, target: 4, type: 'conflict' },
  { source: 5, target: 11, type: 'ref' },
  { source: 5, target: 2, type: 'amend' },
  { source: 5, target: 15, type: 'ref' },
  { source: 6, target: 12, type: 'conflict' },
  { source: 6, target: 11, type: 'ref' },
  { source: 6, target: 8, type: 'ref' },
  { source: 7, target: 10, type: 'ref' },
  { source: 8, target: 11, type: 'ref' },
  { source: 8, target: 2, type: 'ref' },
  { source: 9, target: 3, type: 'amend' },
  { source: 10, target: 14, type: 'ref' },
  { source: 11, target: 6, type: 'amend' },
  { source: 13, target: 2, type: 'ref' },
  { source: 14, target: 10, type: 'amend' },
]
