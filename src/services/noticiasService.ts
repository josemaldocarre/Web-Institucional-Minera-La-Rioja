export const NOTICIA_CATEGORIES = [
  'institucional',
  'ambiente',
  'comunidad',
  'desarrolloMinero',
  'innovacion',
  'inversiones',
] as const

export type NoticiaCategoryId = (typeof NOTICIA_CATEGORIES)[number]

export interface LocalizedText {
  readonly es: string
  readonly en: string
  readonly zh?: string
}

export interface NoticiaImage {
  readonly src: string
  readonly alt: LocalizedText
  readonly width: number
  readonly height: number
}

export interface NoticiaTextPart {
  readonly type: 'text'
  readonly text: LocalizedText
}

export interface NoticiaLinkPart {
  readonly type: 'link'
  readonly href: string
  readonly label: LocalizedText
  readonly external: boolean
}

export interface NoticiaParagraphBlock {
  readonly type: 'paragraph'
  readonly parts: readonly (NoticiaTextPart | NoticiaLinkPart)[]
}

export interface NoticiaHeadingBlock {
  readonly type: 'heading'
  readonly text: LocalizedText
}

export type NoticiaBlock = NoticiaParagraphBlock | NoticiaHeadingBlock

export interface Noticia {
  readonly slug: string
  readonly title: LocalizedText
  readonly category: NoticiaCategoryId
  readonly summary: LocalizedText
  readonly image: NoticiaImage
  readonly publishedAt?: string
  readonly content: readonly NoticiaBlock[]
}

function localized(es: string, en: string, zh?: string): LocalizedText {
  return zh === undefined ? { es, en } : { es, en, zh }
}

function paragraph(es: string, en: string, zh?: string): NoticiaParagraphBlock {
  return {
    type: 'paragraph',
    parts: [{ type: 'text', text: localized(es, en, zh) }],
  }
}

function heading(es: string, en: string, zh?: string): NoticiaHeadingBlock {
  return { type: 'heading', text: localized(es, en, zh) }
}

const noticias: readonly Noticia[] = [
  {
    slug: 'expo-empleo-unlar',
    title: {
      es: 'El Ministerio de Trabajo, Empleo, Industria y Minería participó de la 1° Expo Empleo UNLaR.',
      en: 'The Ministry of Labor, Employment, Industry and Mining took part in the 1st UNLaR Employment Expo.',
      zh: '劳动、就业、工业与矿业部参加了第1届 Expo Empleo UNLaR。',
    },
    category: 'comunidad',
    summary: {
      es: 'La jornada reunió al Estado, la universidad y el sector privado para acercar oportunidades laborales a estudiantes y graduados, con espacios de orientación, capacitación y difusión de propuestas vinculadas al desarrollo productivo provincial.',
      en: 'The event brought together the provincial government, the university and the private sector to bring job opportunities closer to students and graduates, with spaces for guidance, training and dissemination of proposals linked to provincial productive development.',
      zh: '此次活动汇集了政府、大学和私营部门，为学生和毕业生提供就业机会，并设有指导、培训以及推广与本省生产发展相关方案的环节。',
    },
    image: {
      src: '/images/noticias/1er%20Expo%20Empleo%20UNLaR.png',
      width: 1049,
      height: 697,
      alt: {
        es: 'Stand del Ministerio de Trabajo, Empleo, Industria y Minería durante la 1° Expo Empleo UNLaR.',
        en: 'Stand of the Ministry of Labor, Employment, Industry and Mining during the 1st UNLaR Employment Expo.',
        zh: '劳动、就业、工业与矿业部在第1届 Expo Empleo UNLaR期间的展位。',
      },
    },
    content: [
      paragraph(
        'El pasado miércoles 21 se llevó a cabo la 1° Expo Empleo UNLaR en el hall del Rectorado de la Universidad Nacional de La Rioja.',
        'Last Wednesday the 21st, the 1st UNLaR Employment Expo was held in the hall of the Rectorate of the Universidad Nacional de La Rioja.',
        '上周三21日，第1届 Expo Empleo UNLaR在 Universidad Nacional de La Rioja 的 Rectorado 大厅举行。',
      ),
      paragraph(
        'La misma contó con la presencia de las autoridades universitarias, encabezadas por su rectora, Natalia Albarez Gómez, y la participación del ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán.',
        'It was attended by the university authorities, led by the rector, Natalia Albarez Gómez, and by the Minister of Labor, Employment, Industry and Mining, Federico Bazán.',
        '大学负责人出席了活动，由校长 Natalia Albarez Gómez 率领，劳动、就业、工业与矿业部部长 Federico Bazán 也参加了活动。',
      ),
      paragraph(
        'En la oportunidad, el Ministro expresó: "Las oportunidades las vemos acá, en la Provincia. Y de nuestra parte, el rol del Estado es generar las condiciones claras en conjunto con la UNLaR, el sector privado y los trabajadores, porque creemos firmemente que la minería y la industria van a ser los principales motores de empleo y desarrollo en La Rioja".',
        'On that occasion, the Minister said: "We see the opportunities here, in the Province. For our part, the role of the State is to create clear conditions together with UNLaR, the private sector and workers, because we firmly believe that mining and industry will be the main engines of employment and development in La Rioja."',
        '部长在此场合表示：“我们认为机会就在这里，在本省。就我们而言，政府的作用是与 UNLaR、私营部门和劳动者共同创造明确的条件，因为我们坚信，矿业和工业将成为拉里奥哈就业与发展的主要引擎。”',
      ),
      paragraph(
        'Asimismo, la rectora de la Casa de Altos Estudios, Natalia Albarez Gómez, comentó: "Desde la universidad ponemos el recurso humano más importante, formando profesionales con un enfoque multidisciplinario y de gran calidad. Estamos convencidos de que el verdadero desarrollo de La Rioja se logra cuando logramos esa sinergia permanente entre la academia, un Estado que planifique con reglas claras y un sector privado que apueste e invierta en nuestra provincia", expresó.',
        'The rector of the university, Natalia Albarez Gómez, also said: "From the university we contribute the most important human resource, training professionals with a multidisciplinary approach and high quality. We are convinced that the true development of La Rioja is achieved when we sustain that ongoing synergy between academia, a State that plans with clear rules, and a private sector that commits to and invests in our province."',
        '该高校校长 Natalia Albarez Gómez 还说道：“大学投入最重要的人力资源，以多学科、高质量的方式培养专业人才。我们确信，当学术界、一个以明确规则进行规划的政府，以及一个愿意投入并在本省投资的私营部门之间形成持续协同，拉里奥哈才能实现真正的发展。”她表示。',
      ),
      paragraph(
        'De igual modo, Martín Roldán, abogado cofundador y vicepresidente de OBEMA S.A. manifestó: "Como egresado de nuestra universidad, la UNLaR, de donde soy primera generación de profesionales en la familia, destaco que con un Estado que nos acompañe con reglas claras y un equipo multidisciplinario en el ámbito privado, es posible crecer desde La Rioja y trascender fronteras".',
        'Martín Roldán, lawyer, cofounder and vice president of OBEMA S.A., likewise said: "As a graduate of our university, UNLaR, where I am the first generation of professionals in my family, I stress that with a State that supports us with clear rules and a multidisciplinary team in the private sector, it is possible to grow from La Rioja and go beyond its borders."',
        '同样，OBEMA S.A. 联合创始人、律师兼副总裁 Martín Roldán 表示：“作为我们的大学 UNLaR 的毕业生，也是家中第一代专业人员，我要强调，有一个以明确规则支持我们的政府，以及私营领域的多学科团队，就有可能从拉里奥哈成长并走向更远。”',
      ),
      paragraph(
        'La jornada tuvo como objetivo acercar el sector académico, el sector privado y el sector público a los estudiantes y graduados de la UNLaR, conectando talentos y oportunidades del mundo laboral.',
        'The event set out to bring the academic sector, the private sector and the public sector closer to UNLaR students and graduates, connecting talent with opportunities in the world of work.',
        '此次活动旨在让学术界、私营部门和公共部门更接近 UNLaR 的学生和毕业生，把人才与就业机会连接起来。',
      ),
      paragraph(
        'Se desarrolló en el hall del Rectorado de la UNLaR donde se dispusieron stands informativos, de emprendedores y empresas y se brindaron distintas charlas sobre la confección de curriculum vitae, oratoria y liderazgo, profesionales y emprendedores, y la minería en La Rioja.',
        'It took place in the hall of the UNLaR Rectorate, where information stands for entrepreneurs and companies were set up, and talks were given on preparing a curriculum vitae, public speaking and leadership, professionals and entrepreneurs, and mining in La Rioja.',
        '活动在 UNLaR 的 Rectorado 大厅举行，设置了创业者和企业的信息展位，并举办了关于撰写 curriculum vitae、演讲与领导力、专业人员与创业者以及拉里奥哈矿业的多场讲座。',
      ),
      paragraph(
        'La secretaría de Industria, junto a la secretaría de Minería y la Unidad de Enlace Provincial del CFI contaron con su stand donde se brindó información detallada a todos los presentes.',
        'The Secretariat of Industry, together with the Secretariat of Mining and the Provincial Liaison Unit of the CFI, had a stand where detailed information was provided to everyone present.',
        'Secretaría de Industria 与矿业秘书处及 Unidad de Enlace Provincial del CFI 设有展位，向所有到场者提供了详细信息。',
      ),
    ],
  },
  {
    slug: 'charla-integra-capital',
    title: {
      es: 'La empresa minera Integra Capital brindó una charla informativa en La Rioja.',
      en: 'The mining company Integra Capital gave an informational talk in La Rioja.',
      zh: '矿业企业 Integra Capital 在拉里奥哈举办了一场信息说明会。',
    },
    category: 'desarrolloMinero',
    summary: {
      es: 'El encuentro reunió al Gobierno provincial y representantes de Integra Capital para presentar oportunidades de contratación, bienes, servicios y perfiles profesionales requeridos para una nueva campaña de exploración, promoviendo la participación de proveedores y trabajadores riojanos.',
      en: 'The meeting brought together the provincial government and representatives of Integra Capital to present contracting opportunities, goods, services and professional profiles required for a new exploration campaign, promoting the participation of Riojan suppliers and workers.',
      zh: '此次会面汇集了省政府与 Integra Capital 的代表，介绍新一轮勘探活动所需的承包机会、物资、服务和专业人员要求，以促进拉里奥哈供应商和劳动者参与。',
    },
    image: {
      src: '/images/noticias/Charla%20empresa%20Integra%20Capital.png',
      width: 1047,
      height: 695,
      alt: {
        es: 'Público durante la charla informativa de Integra Capital en La Rioja.',
        en: 'Audience during the Integra Capital informational talk in La Rioja.',
        zh: 'Integra Capital 在拉里奥哈举办信息说明会期间的听众。',
      },
    },
    content: [
      paragraph(
        'El Ministerio de Trabajo, Empleo, Industria y Minería concretó la charla informativa sobre oportunidades en la cadena de valor, destinada a proveedores y prestadores de servicios mineros junto con la empresa Integra Capital.',
        'The Ministry of Labor, Employment, Industry and Mining held the informational talk on opportunities in the value chain, aimed at mining suppliers and service providers, together with the company Integra Capital.',
        '劳动、就业、工业与矿业部与 Integra Capital 企业共同举办了面向矿业供应商和矿业服务提供者的价值链机会信息说明会。',
      ),
      paragraph(
        'La actividad se realizó en la Sala Federal del Paseo Cultural, y desde la empresa expusieron los bienes, servicios y perfiles profesionales y operativos que la misma requiere para la nueva campaña de exploración que se pondrá en marcha a la brevedad.',
        'The activity took place in the Sala Federal of the Paseo Cultural, and the company presented the goods, services and professional and operational profiles it requires for the new exploration campaign that will begin shortly.',
        '活动在 Sala Federal del Paseo Cultural 举行。企业介绍了即将启动的新一轮勘探活动所需的物资、服务以及专业和操作人员要求。',
      ),
      paragraph(
        'La jornada contó con la presencia del ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán, quien expresó que "para nosotros es fundamental la articulación con empresas estatales como EMSE y el trabajo conjunto con firmas como Integra Capital, que hoy nos acompaña brindando esta charla y mostrando sus proyectos. Buscamos que las mineras que están en etapa de iniciar perforación o en su segundo año tengan contacto directo con nuestros proveedores y pymes locales. La minería es clave para generar oportunidades de mejora en la gente, con total transparencia, cuidado ambiental y uso responsable del agua, convencidos de que a mediano y largo plazo esta actividad modificará estructuralmente la economía provincial y servirá para apalancar el desarrollo de otros sectores como el turismo, la industria y la agroecología."',
        'The Minister of Labor, Employment, Industry and Mining, Federico Bazán, was present and said that "for us, coordination with state-owned companies such as EMSE and joint work with firms such as Integra Capital, which is with us today giving this talk and presenting its projects, are fundamental. We want mining companies that are about to start drilling or are in their second year to have direct contact with our local suppliers and SMEs. Mining is key to creating opportunities for people to improve their lives, with full transparency, environmental care and responsible water use. We are convinced that, in the medium and long term, this activity will structurally change the provincial economy and will help drive the development of other sectors such as tourism, industry and agroecology."',
        '活动有劳动、就业、工业与矿业部部长 Federico Bazán 出席。他表示：“对我们而言，与 EMSE 等国有企业的衔接，以及与 Integra Capital 等公司的共同工作至关重要。该公司今天与我们一同举办这次说明会并介绍其项目。我们希望正在准备开始钻探或处于第二年的矿业企业，能与我们的本地供应商和中小企业直接接触。矿业是为人们创造改善机会的关键，同时要做到完全透明、保护环境并负责任地用水。我们确信，从中长期看，这项活动将从结构上改变本省经济，并有助于带动旅游、工业和生态农业等其他部门的发展。”',
      ),
      paragraph(
        'De igual modo, acompañó la charla la diputada nacional Gabriela Pedrali quien destacó el fuerte acompañamiento del Estado provincial y valoró el trabajo conjunto con Integra Capital. En su discurso, enfatizó que el objetivo principal es que los jóvenes riojanos se conviertan en verdaderos protagonistas del desarrollo económico de la provincia.',
        'National Deputy Gabriela Pedrali also took part in the talk. She highlighted the strong support of the provincial government and valued the joint work with Integra Capital. In her remarks, she emphasized that the main objective is for young people from La Rioja to become true protagonists of the economic development of the province.',
        '同样，diputada nacional Gabriela Pedrali 也出席了说明会。她强调了省级政府的有力支持，并肯定了与 Integra Capital 的共同工作。她在讲话中强调，主要目标是让拉里奥哈青年成为本省经济发展的真正主角。',
      ),
      paragraph(
        'También estuvo presente la vicegobernadora Teresita Madera quien manifestó: "es un gran orgullo, como gobierno de la provincia, estar en esta instancia, en donde una empresa está abriendo el proceso de su proveeduría, para que todos aquellos que tienen la intencionalidad de ser parte del desarrollo económico de la provincia, y de una de las industrias que tiene mayor perspectiva de crecimiento en el mundo".',
        'Vice Governor Teresita Madera was also present and said: "it is a great source of pride, as the provincial government, to be at this stage, where a company is opening its supplier process so that everyone who intends to be part of the economic development of the province, and of one of the industries with the greatest growth prospects in the world."',
        '拉里奥哈副省长 Teresita Madera 也出席并表示：“作为省政府，能处在这一时刻是很大的荣幸。一家企业正在开放其供应流程，以便所有有意成为本省经济发展的一部分，以及成为世界上增长前景最大的产业之一的一部分的人。”',
      ),
      paragraph(
        'Por parte de la empresa, Marcelo Idoyaga comentó que "sumar proveedores locales es clave porque en el inicio de los proyectos forman parte del éxito, acompañándonos desde las primeras etapas y permitiéndonos insertar mano de obra local tanto en la empresa como en la cadena de valor".',
        'On behalf of the company, Marcelo Idoyaga said that "adding local suppliers is key because, at the start of the projects, they are part of the success, supporting us from the earliest stages and allowing us to include local labor both in the company and in the value chain."',
        '企业方面，Marcelo Idoyaga 表示：“吸纳本地供应商至关重要，因为在项目起步阶段，他们就是成功的一部分，从最初阶段陪伴我们，并使我们能够在企业本身和价值链中纳入本地劳动力。”',
      ),
      paragraph(
        'Cabe destacar que durante el encuentro, los participantes también se interiorizaron sobre estándares, métodos de contratación, duración de convenios y requerimientos de equipamiento necesarios para participar como proveedores.',
        'During the meeting, participants also learned about standards, contracting methods, the duration of agreements and the equipment requirements needed to take part as suppliers.',
        '值得指出的是，会面期间，参与者还了解了作为供应商参与所需的标准、承包方式、协议期限和设备要求。',
      ),
      {
        type: 'paragraph',
        parts: [
          {
            type: 'text',
            text: {
              es: 'Finalmente, se informa que quienes deseen inscribirse como proveedores mineros en la empresa Integra Capital pueden registrarse en ',
              en: 'Finally, those who wish to register as mining suppliers with the company Integra Capital can do so at ',
              zh: '最后，现告知希望在 Integra Capital 企业登记为矿业供应商的人员，可在以下地址登记： ',
            },
          },
          {
            type: 'link',
            href: 'mailto:contact@intregralithium.com',
            label: {
              es: 'contact@intregralithium.com',
              en: 'contact@intregralithium.com',
              zh: 'contact@intregralithium.com',
            },
            external: true,
          },
          {
            type: 'text',
            text: {
              es: ' como así también en la web ',
              en: ' and also on the website ',
              zh: ' ，也可在网站 ',
            },
          },
          {
            type: 'link',
            href: 'https://proveedoresmineros.larioja.gob.ar/',
            label: {
              es: 'proveedoresmineros.larioja.gob.ar',
              en: 'proveedoresmineros.larioja.gob.ar',
              zh: 'proveedoresmineros.larioja.gob.ar',
            },
            external: true,
          },
          {
            type: 'text',
            text: {
              es: '.',
              en: '.',
              zh: '.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'capacitaciones-plan-minerales-no-metaliferos',
    title: {
      es: 'Inician las capacitaciones del Plan de Minerales No Metalíferos.',
      en: 'Training sessions of the Non-Metallic Minerals Plan begin.',
      zh: 'Plan de Minerales No Metalíferos 的培训开始。',
    },
    category: 'comunidad',
    summary: {
      es: 'El programa contempla capacitaciones sobre minería no metalífera, gestión ambiental, seguridad laboral, desarrollo de proveedores y herramientas financieras, con el objetivo de fortalecer las capacidades locales vinculadas a la actividad minera.',
      en: 'The program includes training on non-metallic mining, environmental management, occupational safety, supplier development and financial tools, with the aim of strengthening local capacities linked to mining activity.',
      zh: '该项目包括关于非金属矿业、环境管理、劳动安全、供应商发展以及金融工具的培训，旨在加强与矿业活动相关的本地能力。',
    },
    image: {
      src: '/images/noticias/Capacitaciones%20Plan%20de%20minerales%20no%20metaliferos.png',
      width: 593,
      height: 797,
      alt: {
        es: 'Afiche de las capacitaciones territoriales del Plan de Minería No Metalífera.',
        en: 'Poster for the territorial training sessions of the Non-Metallic Mining Plan.',
        zh: 'Plan de Minería No Metalífera 地区培训的海报。',
      },
    },
    content: [
      paragraph(
        'El Ministerio de Trabajo, Empleo, Industria y Minería informó que en los próximos días dará inicio el Programa de Capacitaciones del Plan de Minerales No Metalíferos en los ocho departamentos de "Los Llanos Riojanos".',
        'The Ministry of Labor, Employment, Industry and Mining reported that the Training Program of the Non-Metallic Minerals Plan will begin in the coming days in the eight departments of "Los Llanos Riojanos".',
        '劳动、就业、工业与矿业部告知，未来数日将在“Los Llanos Riojanos”的八个行政区启动 Plan de Minerales No Metalíferos 培训项目。',
      ),
      paragraph(
        'En esta oportunidad, el jueves 26 de noviembre se capacitará en Ulapes y Milagro, mientras que el viernes 27 se realizará en Malanzán y Chepes. La convocatoria está destinada a comerciantes, empresas y público en general.',
        'On this occasion, training will be held on Thursday, November 26 in Ulapes and Milagro, and on Friday the 27th in Malanzán and Chepes. The call is aimed at merchants, companies and the general public.',
        '此次将于11月26日星期四在 Ulapes 和 Milagro 开展培训，11月27日星期五在 Malanzán 和 Chepes 开展。邀请对象为商家、企业和公众。',
      ),
      paragraph(
        'De igual modo, se destacó que los asistentes se formarán en temáticas como: introducción a la Minería No Metalífera en los Llanos Riojanos, Gestión Ambiental y Uso Sostenible de Recursos Hídricos en Minería, Seguridad, Higiene y Salud Ocupacional en Minería, Desarrollo de Proveedores Mineros, Gestión Financiera y Acceso al Crédito para Emprendimientos Mineros, Régimen Legal, Laboral y Tributario Aplicado a la Actividad Minera y Herramientas Personales para la Inserción Laboral en el Sector Minero.',
        'It was also highlighted that participants will train on topics such as: introduction to Non-Metallic Mining in Los Llanos Riojanos, Environmental Management and Sustainable Use of Water Resources in Mining, Occupational Safety, Hygiene and Health in Mining, Development of Mining Suppliers, Financial Management and Access to Credit for Mining Ventures, Legal, Labor and Tax Regime Applied to Mining Activity, and Personal Tools for Labor Insertion in the Mining Sector.',
        '同样，与会者将接受以下主题的培训：Los Llanos Riojanos 非金属矿业入门，矿业中的环境管理与水资源可持续利用，矿业中的安全、卫生与职业健康，矿业供应商发展，矿业创业项目的财务管理与信贷获取，适用于矿业活动的法律、劳动和税收制度，以及进入矿业部门就业的个人工具。',
      ),
      {
        type: 'paragraph',
        parts: [
          {
            type: 'text',
            text: {
              es: 'Finalmente, se informó que está previsto antes de que termine el corriente año llegar con las capacitaciones a cada uno de los ocho departamentos de "Los Llanos". Los interesados en participar deben ingresar e inscribirse en el siguiente link: ',
              en: 'Finally, it was reported that the training sessions are expected to reach each of the eight departments of "Los Llanos" before the end of the current year. Those interested in taking part must go to the following link and register: ',
              zh: '最后，据告知，预计在本年度结束前，培训将覆盖“Los Llanos”的八个行政区。有意参加者须进入以下链接登记： ',
            },
          },
          {
            type: 'link',
            href: 'https://forms.gle/vid3WMhqD4tLAE3CA',
            label: {
              es: 'https://forms.gle/vid3WMhqD4tLAE3CA',
              en: 'https://forms.gle/vid3WMhqD4tLAE3CA',
              zh: 'https://forms.gle/vid3WMhqD4tLAE3CA',
            },
            external: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'diplomatura-gestion-minera-utn',
    title: {
      es: 'La Rioja apuesta y fortalece la formación profesional minera.',
      en: 'La Rioja commits to and strengthens professional mining training.',
      zh: '拉里奥哈致力于并加强矿业专业人才培养。',
    },
    category: 'comunidad',
    summary: {
      es: 'La entrega de certificados a los egresados de la Diplomatura en Gestión Minera destaca el trabajo conjunto entre el Gobierno provincial y las instituciones educativas para fortalecer la formación profesional y preparar recursos humanos para el desarrollo minero.',
      en: 'The presentation of certificates to the graduates of the Diploma in Mining Management highlights the joint work of the provincial government and educational institutions to strengthen professional training and prepare human resources for mining development.',
      zh: '向 Diplomatura en Gestión Minera 的结业学员颁发证书，体现了省政府与教育机构为加强专业培养、为矿业发展准备人力资源而开展的共同工作。',
    },
    image: {
      src: '/images/noticias/Entrega%20de%20titulos%20Diplomatura%20en%20gestion%20minera%20-%20UTN.png',
      width: 1196,
      height: 670,
      alt: {
        es: 'Egresados de la Diplomatura en Gestión Minera con sus certificados en la UTN.',
        en: 'Graduates of the Diploma in Mining Management with their certificates at the UTN.',
        zh: 'Diplomatura en Gestión Minera 的结业学员在 UTN 手持证书。',
      },
    },
    content: [
      paragraph(
        'La Universidad Tecnológica Nacional, Facultad Regional La Rioja, realizó la entrega de certificados a los egresados de la Diplomatura en Gestión Minera, una propuesta de formación que busca fortalecer los conocimientos y las capacidades profesionales vinculadas a una actividad estratégica para el desarrollo productivo de la provincia.',
        'The Universidad Tecnológica Nacional, Facultad Regional La Rioja, presented certificates to the graduates of the Diploma in Mining Management, a training program that seeks to strengthen the knowledge and professional capacities linked to an activity that is strategic for the productive development of the province.',
        'Universidad Tecnológica Nacional, Facultad Regional La Rioja 向 Diplomatura en Gestión Minera 的结业学员颁发了证书。这一培养方案旨在加强与对本省生产发展具有战略意义的一项活动相关的知识和专业能力。',
      ),
      paragraph(
        'Del encuentro participaron autoridades de la UTN y acompañaron el ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán, y la secretaria de Minería, Ivanna Guardia, entre otras autoridades.',
        'Authorities from the UTN took part in the meeting, joined by the Minister of Labor, Employment, Industry and Mining, Federico Bazán, and the Secretary of Mining, Ivanna Guardia, among other authorities.',
        'UTN 的负责人参加了会面，劳动、就业、工业与矿业部部长 Federico Bazán 和矿业秘书 Ivanna Guardia 等负责人也一同出席。',
      ),
      paragraph(
        'En la oportunidad, el rector de la UTN, José Nieto, destacó la importancia de generar espacios de capacitación y formación académica que acompañen el crecimiento de la minería en La Rioja.',
        'On that occasion, the rector of the UTN, José Nieto, highlighted the importance of creating spaces for training and academic education that accompany the growth of mining in La Rioja.',
        'UTN 校长 José Nieto 在此场合强调，建设伴随拉里奥哈矿业增长的培训和学术培养空间十分重要。',
      ),
      paragraph(
        'Por su parte, el ministro Bazán expresó: "es un gran orgullo lograr la finalización de esta diplomatura ya que confiamos en que el desarrollo minero puede convertirse, en el mediano y largo plazo, en una locomotora que impulse otros sectores de la economía provincial".',
        'For his part, Minister Bazán said: "it is a great source of pride to complete this diploma program, because we trust that mining development can become, in the medium and long term, a locomotive that drives other sectors of the provincial economy."',
        '部长 Bazán 则表示：“能够完成 Diplomatura en Gestión Minera 令人非常自豪，因为我们相信，矿业发展在中长期可以成为带动本省经济其他部门的火车头。”',
      ),
      paragraph(
        'De igual modo, los egresados compartieron sus experiencias y valoraron la diplomatura como una herramienta para continuar creciendo profesional y personalmente. También destacaron la importancia de sumar conocimientos y oportunidades de capacitación en una actividad con gran potencial para la provincia.',
        'The graduates likewise shared their experiences and valued the diploma program as a tool for continuing to grow professionally and personally. They also highlighted the importance of adding knowledge and training opportunities in an activity with great potential for the province.',
        '同样，结业学员分享了各自的经历，并认为 Diplomatura en Gestión Minera 是继续在专业和个人方面成长的工具。他们还强调，在一项对本省具有巨大潜力的活动中增加知识和培训机会十分重要。',
      ),
      paragraph(
        'Asimismo, la secretaria Ivanna Guardia manifestó: "que se hable de minería y la comunidad se capacite en el tema es algo muy importante e histórico en La Rioja y es reflejo del trabajo articulado entre instituciones educativas, las comunidades y el Gobierno provincial".',
        'Secretary Ivanna Guardia also said: "talking about mining and having the community train on the subject is something very important and historic in La Rioja, and it reflects the coordinated work of educational institutions, communities and the provincial government."',
        '矿业秘书 Ivanna Guardia 还表示：“谈论矿业并让社区就这一主题接受培训，在拉里奥哈是非常重要且具有历史意义的事情，也反映出教育机构、社区和省政府之间协同工作的成果。”',
      ),
      paragraph(
        'La realización de esta diplomatura representa un paso importante para fortalecer el vínculo entre educación, formación profesional y desarrollo productivo, promoviendo más oportunidades de capacitación y preparando recursos humanos para los desafíos que plantea el crecimiento de la actividad minera en La Rioja.',
        'Holding this diploma program is an important step toward strengthening the link between education, professional training and productive development, promoting more training opportunities and preparing human resources for the challenges posed by the growth of mining activity in La Rioja.',
        '举办 Diplomatura en Gestión Minera 是加强教育、专业培养与生产发展之间联系的重要一步。它提供更多培训机会，并为拉里奥哈矿业活动增长所带来的挑战准备人力资源。',
      ),
    ],
  },
  {
    slug: 'bypass-guandacol',
    title: {
      es: 'El bypass de Guandacol avanza con financiamiento y plazos definidos.',
      en: 'The Guandacol bypass moves forward with financing and defined timelines.',
      zh: 'Guandacol 绕行道路在已确定的融资和期限下向前推进。',
    },
    category: 'inversiones',
    summary: {
      es: 'El acuerdo establece las condiciones para licitar y construir un bypass de aproximadamente cuatro kilómetros que conectará las rutas 40 y 506. La obra será financiada por Vicuña y prevé oportunidades para empresas y trabajadores riojanos.',
      en: 'The agreement sets the conditions to tender and build a bypass of approximately four kilometers that will connect routes 40 and 506. The work will be financed by Vicuña and is expected to create opportunities for Riojan companies and workers.',
      zh: '协议确定了招标并建设一条约四公里、连接40号公路和506号公路的绕行道路的条件。工程将由 Vicuña 出资，并预计为拉里奥哈企业和劳动者带来机会。',
    },
    image: {
      src: '/images/noticias/Construcci%C3%B3n%20del%20bypass%20de%20Guandacol.png',
      width: 1049,
      height: 695,
      alt: {
        es: 'Encuentro de autoridades por el acuerdo del bypass de Guandacol.',
        en: 'Meeting of authorities for the Guandacol bypass agreement.',
        zh: '当局就 Guandacol 绕行道路协议举行会面。',
      },
    },
    content: [
      paragraph(
        'La obra, de aproximadamente cuatro kilómetros de extensión, conectará la Ruta Nacional 40 con la Ruta Provincial 506 y permitirá desviar el tránsito pesado asociado al proyecto minero fuera del área urbana de Guandacol. Será financiada íntegramente por Vicuña y el proceso licitatorio estará abierto a empresas radicadas en La Rioja, generando oportunidades para trabajadores y proveedores locales.',
        'The work, approximately four kilometers long, will connect National Route 40 with Provincial Route 506 and will make it possible to divert the heavy traffic associated with the mining project away from the urban area of Guandacol. It will be financed entirely by Vicuña, and the tender process will be open to companies based in La Rioja, creating opportunities for local workers and suppliers.',
        '这项工程长约四公里，将连接40号国道与506号省道，使与矿业项目相关的重型交通绕开 Guandacol 市区。工程将全部由 Vicuña 出资，招标过程向在拉里奥哈注册的企业开放，为本地劳动者和供应商创造机会。',
      ),
      paragraph(
        'El Gobierno de La Rioja, la empresa Vicuña y el municipio de Coronel Felipe Varela concretaron un acuerdo que establece las condiciones para avanzar con la licitación y posterior construcción del bypass de Guandacol, una obra de infraestructura vial largamente esperada por la comunidad de esa localidad.',
        'The Government of La Rioja, the company Vicuña and the municipality of Coronel Felipe Varela reached an agreement that sets the conditions to move forward with the tender and subsequent construction of the Guandacol bypass, a road infrastructure work long awaited by the community of that locality.',
        '拉里奥哈省政府、Vicuña 企业与 Coronel Felipe Varela 市达成协议，确定推进 Guandacol 绕行道路招标及随后施工的条件。这是该地社区期盼已久的道路基础设施工程。',
      ),
      paragraph(
        'Del encuentro participaron el gobernador Ricardo Quintela; el ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán; el intendente de Coronel Felipe Varela, Hugo Páez; y el titular de la Administración Provincial de Vialidad, Jorge Escudero. En representación de Vicuña estuvieron presentes José Morea, Country Director, y Norma Ramiro, directora de Asuntos Corporativos.',
        'The meeting was attended by Governor Ricardo Quintela; the Minister of Labor, Employment, Industry and Mining, Federico Bazán; the mayor of Coronel Felipe Varela, Hugo Páez; and the head of the Administración Provincial de Vialidad, Jorge Escudero. Representing Vicuña were José Morea, Country Director, and Norma Ramiro, Corporate Affairs Director.',
        '参加会面的有拉里奥哈省长 Ricardo Quintela；劳动、就业、工业与矿业部部长 Federico Bazán；Coronel Felipe Varela 的 intendente Hugo Páez；以及 Administración Provincial de Vialidad 负责人 Jorge Escudero。代表 Vicuña 出席的有 Country Director José Morea，以及 directora de Asuntos Corporativos Norma Ramiro。',
      ),
      paragraph(
        'La obra tiene como objetivo reducir la circulación de vehículos pesados por el área urbana de Guandacol, mejorar las condiciones de seguridad vial para los vecinos y usuarios de las rutas, y facilitar el acceso al proyecto Vicuña, ubicado en la provincia de San Juan.',
        'The work aims to reduce the circulation of heavy vehicles through the urban area of Guandacol, improve road safety conditions for residents and road users, and facilitate access to the Vicuña project, located in the province of San Juan.',
        '工程旨在减少重型车辆在 Guandacol 市区的通行，改善居民和道路使用者的道路安全条件，并便于前往位于 San Juan 省的 Vicuña 项目。',
      ),
      paragraph(
        'El ministro Federico Bazán explicó que el convenio es el resultado de un trabajo conjunto que se viene desarrollando desde hace tiempo y que tuvo como antecedente la reunión que mantuvo el gobernador Ricardo Quintela, hace aproximadamente tres semanas, con las máximas autoridades de Vicuña en Argentina.',
        'Minister Federico Bazán explained that the agreement is the result of joint work that has been under way for some time, and that it followed the meeting Governor Ricardo Quintela held, approximately three weeks earlier, with the highest authorities of Vicuña in Argentina.',
        '部长 Federico Bazán 解释说，该协议是长期以来共同工作的结果，其前因是拉里奥哈省长 Ricardo Quintela 大约三周前与 Vicuña 在阿根廷的最高负责人举行的会面。',
      ),
      paragraph(
        'En ese sentido, destacó que en el convenio "específicamente ya se acuerdan los términos y el avance concreto, con tiempos, de una obra reclamada, esperada, que se va a desarrollar en Guandacol".',
        'In that regard, he stressed that the agreement "specifically already sets the terms and the concrete progress, with timelines, of a requested and awaited work that will be carried out in Guandacol."',
        '为此，他强调，协议中“已经具体商定了一项将在 Guandacol 实施的、人们要求并期待的工程的条款、具体进展和时间”。',
      ),
      paragraph(
        'Asimismo, puso de relieve la voluntad de las partes involucradas para avanzar hacia el inicio de los trabajos.',
        'He also highlighted the willingness of the parties involved to move toward the start of the works.',
        '他还强调了相关各方推进工程开工的意愿。',
      ),
      paragraph(
        'Por su parte, José Morea, Country Director de Vicuña, explicó que el acuerdo permitirá avanzar con la licitación y construcción del bypass. "La firma del acuerdo que sucedió hoy era un paso necesario y fundamental para poder encarar esta licitación y empezar con las obras lo antes posible", sostuvo.',
        'For his part, José Morea, Country Director of Vicuña, explained that the agreement will make it possible to move forward with the tender and construction of the bypass. "The signing of the agreement that took place today was a necessary and fundamental step in order to take on this tender and start the works as soon as possible," he said.',
        'Vicuña 的 Country Director José Morea 则解释说，该协议将使绕行道路的招标和施工得以推进。他表示：“今天签署的协议，是着手这次招标并尽快开工所必需且根本的一步。”',
      ),
      heading(
        'Financiamiento y oportunidades para empresas riojanas',
        'Financing and opportunities for Riojan companies',
        '面向拉里奥哈企业的融资与机会',
      ),
      paragraph(
        'En el marco del convenio, Vicuña estará a cargo del financiamiento integral y la supervisión de la construcción del bypass. El proceso licitatorio estará abierto a empresas radicadas en La Rioja, de acuerdo con los procedimientos de contratación de la compañía.',
        'Under the agreement, Vicuña will be responsible for the full financing and supervision of the construction of the bypass. The tender process will be open to companies based in La Rioja, in accordance with the company contracting procedures.',
        '根据协议，Vicuña 将负责绕行道路建设的全部融资和施工监督。招标过程将按照该公司的承包程序，向在拉里奥哈注册的企业开放。',
      ),
      paragraph(
        'Morea destacó que esta modalidad permitirá generar oportunidades tanto para trabajadores como para proveedores locales.',
        'Morea stressed that this approach will create opportunities for both local workers and local suppliers.',
        'Morea 强调，这种方式将为劳动者和本地供应商都创造机会。',
      ),
      paragraph(
        'Se prevé que la construcción comience durante el primer trimestre de 2027, una vez que el convenio entre en vigencia tras su ratificación por parte de la Legislatura provincial y se aseguren los permisos correspondientes y la disponibilidad de los terrenos. El plazo estimado de construcción es de diez meses.',
        'Construction is expected to begin during the first quarter of 2027, once the agreement enters into force after its ratification by the provincial Legislature and the corresponding permits and the availability of the land are secured. The estimated construction period is ten months.',
        '预计施工将于2027年第一季度开始，前提是协议在 Legislatura provincial 批准后生效，并确保相应许可和土地可用。预计工期为十个月。',
      ),
      heading(
        'Hacia un acuerdo de cooperación más amplio',
        'Toward a broader cooperation agreement',
        '迈向更广泛的合作协议',
      ),
      paragraph(
        'En paralelo, el Gobierno de La Rioja y Vicuña mantienen instancias de diálogo orientadas a avanzar hacia un acuerdo de cooperación más amplio.',
        'In parallel, the Government of La Rioja and Vicuña are maintaining talks aimed at moving toward a broader cooperation agreement.',
        '与此同时，拉里奥哈省政府与 Vicuña 保持对话，以推进一项更广泛的合作协议。',
      ),
      paragraph(
        '"Seguiremos trabajando con el gobernador y sus equipos en este diálogo constructivo que venimos llevando para avanzar hacia un acuerdo de cooperación más amplio a la brevedad", expresó Morea.',
        '"We will continue working with the governor and his teams in this constructive dialogue that we have been carrying forward, in order to move toward a broader cooperation agreement as soon as possible," Morea said.',
        'Morea 表示：“我们将继续与省长及其团队开展我们一直进行的建设性对话，以便尽快推进一项更广泛的合作协议。”',
      ),
    ],
  },
]

export function textForLanguage(text: LocalizedText, language: string): string {
  if (language.startsWith('en')) {
    return text.en
  }
  if (language.startsWith('zh') && text.zh?.trim()) {
    return text.zh
  }
  return text.es
}

export function formatNewsDate(isoDate: string, language: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  if (!match) {
    return ''
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const utc = new Date(Date.UTC(year, month - 1, day))

  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() !== month - 1 ||
    utc.getUTCDate() !== day
  ) {
    return ''
  }

  return new Intl.DateTimeFormat(language.startsWith('en') ? 'en' : 'es', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utc)
}

export function getNoticias(): readonly Noticia[] {
  return noticias
}

export function getNoticiaBySlug(slug: string): Noticia | undefined {
  return noticias.find((noticia) => noticia.slug === slug)
}
