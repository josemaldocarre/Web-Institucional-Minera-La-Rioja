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

function paragraph(es: string, en: string): NoticiaParagraphBlock {
  return {
    type: 'paragraph',
    parts: [{ type: 'text', text: { es, en } }],
  }
}

function heading(es: string, en: string): NoticiaHeadingBlock {
  return { type: 'heading', text: { es, en } }
}

const noticias: readonly Noticia[] = [
  {
    slug: 'expo-empleo-unlar',
    title: {
      es: 'El Ministerio de Trabajo, Empleo, Industria y Minería participó de la 1° Expo Empleo UNLaR.',
      en: 'The Ministry of Labor, Employment, Industry and Mining took part in the 1st UNLaR Employment Expo.',
    },
    category: 'comunidad',
    summary: {
      es: 'La jornada reunió al Estado, la universidad y el sector privado para acercar oportunidades laborales a estudiantes y graduados, con espacios de orientación, capacitación y difusión de propuestas vinculadas al desarrollo productivo provincial.',
      en: 'The event brought together the provincial government, the university and the private sector to bring job opportunities closer to students and graduates, with spaces for guidance, training and dissemination of proposals linked to provincial productive development.',
    },
    image: {
      src: '/images/noticias/1er%20Expo%20Empleo%20UNLaR.png',
      width: 1049,
      height: 697,
      alt: {
        es: 'Stand del Ministerio de Trabajo, Empleo, Industria y Minería durante la 1° Expo Empleo UNLaR.',
        en: 'Stand of the Ministry of Labor, Employment, Industry and Mining during the 1st UNLaR Employment Expo.',
      },
    },
    content: [
      paragraph(
        'El pasado miércoles 21 se llevó a cabo la 1° Expo Empleo UNLaR en el hall del Rectorado de la Universidad Nacional de La Rioja.',
        'Last Wednesday the 21st, the 1st UNLaR Employment Expo was held in the hall of the Rectorate of the Universidad Nacional de La Rioja.',
      ),
      paragraph(
        'La misma contó con la presencia de las autoridades universitarias, encabezadas por su rectora, Natalia Albarez Gómez, y la participación del ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán.',
        'It was attended by the university authorities, led by the rector, Natalia Albarez Gómez, and by the Minister of Labor, Employment, Industry and Mining, Federico Bazán.',
      ),
      paragraph(
        'En la oportunidad, el Ministro expresó: "Las oportunidades las vemos acá, en la Provincia. Y de nuestra parte, el rol del Estado es generar las condiciones claras en conjunto con la UNLaR, el sector privado y los trabajadores, porque creemos firmemente que la minería y la industria van a ser los principales motores de empleo y desarrollo en La Rioja".',
        'On that occasion, the Minister said: "We see the opportunities here, in the Province. For our part, the role of the State is to create clear conditions together with UNLaR, the private sector and workers, because we firmly believe that mining and industry will be the main engines of employment and development in La Rioja."',
      ),
      paragraph(
        'Asimismo, la rectora de la Casa de Altos Estudios, Natalia Albarez Gómez, comentó: "Desde la universidad ponemos el recurso humano más importante, formando profesionales con un enfoque multidisciplinario y de gran calidad. Estamos convencidos de que el verdadero desarrollo de La Rioja se logra cuando logramos esa sinergia permanente entre la academia, un Estado que planifique con reglas claras y un sector privado que apueste e invierta en nuestra provincia", expresó.',
        'The rector of the university, Natalia Albarez Gómez, also said: "From the university we contribute the most important human resource, training professionals with a multidisciplinary approach and high quality. We are convinced that the true development of La Rioja is achieved when we sustain that ongoing synergy between academia, a State that plans with clear rules, and a private sector that commits to and invests in our province."',
      ),
      paragraph(
        'De igual modo, Martín Roldán, abogado cofundador y vicepresidente de OBEMA S.A. manifestó: "Como egresado de nuestra universidad, la UNLaR, de donde soy primera generación de profesionales en la familia, destaco que con un Estado que nos acompañe con reglas claras y un equipo multidisciplinario en el ámbito privado, es posible crecer desde La Rioja y trascender fronteras".',
        'Martín Roldán, lawyer, cofounder and vice president of OBEMA S.A., likewise said: "As a graduate of our university, UNLaR, where I am the first generation of professionals in my family, I stress that with a State that supports us with clear rules and a multidisciplinary team in the private sector, it is possible to grow from La Rioja and go beyond its borders."',
      ),
      paragraph(
        'La jornada tuvo como objetivo acercar el sector académico, el sector privado y el sector público a los estudiantes y graduados de la UNLaR, conectando talentos y oportunidades del mundo laboral.',
        'The event set out to bring the academic sector, the private sector and the public sector closer to UNLaR students and graduates, connecting talent with opportunities in the world of work.',
      ),
      paragraph(
        'Se desarrolló en el hall del Rectorado de la UNLaR donde se dispusieron stands informativos, de emprendedores y empresas y se brindaron distintas charlas sobre la confección de curriculum vitae, oratoria y liderazgo, profesionales y emprendedores, y la minería en La Rioja.',
        'It took place in the hall of the UNLaR Rectorate, where information stands for entrepreneurs and companies were set up, and talks were given on preparing a curriculum vitae, public speaking and leadership, professionals and entrepreneurs, and mining in La Rioja.',
      ),
      paragraph(
        'La secretaría de Industria, junto a la secretaría de Minería y la Unidad de Enlace Provincial del CFI contaron con su stand donde se brindó información detallada a todos los presentes.',
        'The Secretariat of Industry, together with the Secretariat of Mining and the Provincial Liaison Unit of the CFI, had a stand where detailed information was provided to everyone present.',
      ),
    ],
  },
  {
    slug: 'charla-integra-capital',
    title: {
      es: 'La empresa minera Integra Capital brindó una charla informativa en La Rioja.',
      en: 'The mining company Integra Capital gave an informational talk in La Rioja.',
    },
    category: 'desarrolloMinero',
    summary: {
      es: 'El encuentro reunió al Gobierno provincial y representantes de Integra Capital para presentar oportunidades de contratación, bienes, servicios y perfiles profesionales requeridos para una nueva campaña de exploración, promoviendo la participación de proveedores y trabajadores riojanos.',
      en: 'The meeting brought together the provincial government and representatives of Integra Capital to present contracting opportunities, goods, services and professional profiles required for a new exploration campaign, promoting the participation of Riojan suppliers and workers.',
    },
    image: {
      src: '/images/noticias/Charla%20empresa%20Integra%20Capital.png',
      width: 1047,
      height: 695,
      alt: {
        es: 'Público durante la charla informativa de Integra Capital en La Rioja.',
        en: 'Audience during the Integra Capital informational talk in La Rioja.',
      },
    },
    content: [
      paragraph(
        'El Ministerio de Trabajo, Empleo, Industria y Minería concretó la charla informativa sobre oportunidades en la cadena de valor, destinada a proveedores y prestadores de servicios mineros junto con la empresa Integra Capital.',
        'The Ministry of Labor, Employment, Industry and Mining held the informational talk on opportunities in the value chain, aimed at mining suppliers and service providers, together with the company Integra Capital.',
      ),
      paragraph(
        'La actividad se realizó en la Sala Federal del Paseo Cultural, y desde la empresa expusieron los bienes, servicios y perfiles profesionales y operativos que la misma requiere para la nueva campaña de exploración que se pondrá en marcha a la brevedad.',
        'The activity took place in the Sala Federal of the Paseo Cultural, and the company presented the goods, services and professional and operational profiles it requires for the new exploration campaign that will begin shortly.',
      ),
      paragraph(
        'La jornada contó con la presencia del ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán, quien expresó que "para nosotros es fundamental la articulación con empresas estatales como EMSE y el trabajo conjunto con firmas como Integra Capital, que hoy nos acompaña brindando esta charla y mostrando sus proyectos. Buscamos que las mineras que están en etapa de iniciar perforación o en su segundo año tengan contacto directo con nuestros proveedores y pymes locales. La minería es clave para generar oportunidades de mejora en la gente, con total transparencia, cuidado ambiental y uso responsable del agua, convencidos de que a mediano y largo plazo esta actividad modificará estructuralmente la economía provincial y servirá para apalancar el desarrollo de otros sectores como el turismo, la industria y la agroecología."',
        'The Minister of Labor, Employment, Industry and Mining, Federico Bazán, was present and said that "for us, coordination with state-owned companies such as EMSE and joint work with firms such as Integra Capital, which is with us today giving this talk and presenting its projects, are fundamental. We want mining companies that are about to start drilling or are in their second year to have direct contact with our local suppliers and SMEs. Mining is key to creating opportunities for people to improve their lives, with full transparency, environmental care and responsible water use. We are convinced that, in the medium and long term, this activity will structurally change the provincial economy and will help drive the development of other sectors such as tourism, industry and agroecology."',
      ),
      paragraph(
        'De igual modo, acompañó la charla la diputada nacional Gabriela Pedrali quien destacó el fuerte acompañamiento del Estado provincial y valoró el trabajo conjunto con Integra Capital. En su discurso, enfatizó que el objetivo principal es que los jóvenes riojanos se conviertan en verdaderos protagonistas del desarrollo económico de la provincia.',
        'National Deputy Gabriela Pedrali also took part in the talk. She highlighted the strong support of the provincial government and valued the joint work with Integra Capital. In her remarks, she emphasized that the main objective is for young people from La Rioja to become true protagonists of the economic development of the province.',
      ),
      paragraph(
        'También estuvo presente la vicegobernadora Teresita Madera quien manifestó: "es un gran orgullo, como gobierno de la provincia, estar en esta instancia, en donde una empresa está abriendo el proceso de su proveeduría, para que todos aquellos que tienen la intencionalidad de ser parte del desarrollo económico de la provincia, y de una de las industrias que tiene mayor perspectiva de crecimiento en el mundo".',
        'Vice Governor Teresita Madera was also present and said: "it is a great source of pride, as the provincial government, to be at this stage, where a company is opening its supplier process so that everyone who intends to be part of the economic development of the province, and of one of the industries with the greatest growth prospects in the world."',
      ),
      paragraph(
        'Por parte de la empresa, Marcelo Idoyaga comentó que "sumar proveedores locales es clave porque en el inicio de los proyectos forman parte del éxito, acompañándonos desde las primeras etapas y permitiéndonos insertar mano de obra local tanto en la empresa como en la cadena de valor".',
        'On behalf of the company, Marcelo Idoyaga said that "adding local suppliers is key because, at the start of the projects, they are part of the success, supporting us from the earliest stages and allowing us to include local labor both in the company and in the value chain."',
      ),
      paragraph(
        'Cabe destacar que durante el encuentro, los participantes también se interiorizaron sobre estándares, métodos de contratación, duración de convenios y requerimientos de equipamiento necesarios para participar como proveedores.',
        'During the meeting, participants also learned about standards, contracting methods, the duration of agreements and the equipment requirements needed to take part as suppliers.',
      ),
      {
        type: 'paragraph',
        parts: [
          {
            type: 'text',
            text: {
              es: 'Finalmente, se informa que quienes deseen inscribirse como proveedores mineros en la empresa Integra Capital pueden registrarse en ',
              en: 'Finally, those who wish to register as mining suppliers with the company Integra Capital can do so at ',
            },
          },
          {
            type: 'link',
            href: 'mailto:contact@intregralithium.com',
            label: {
              es: 'contact@intregralithium.com',
              en: 'contact@intregralithium.com',
            },
            external: true,
          },
          {
            type: 'text',
            text: {
              es: ' como así también en la web ',
              en: ' and also on the website ',
            },
          },
          {
            type: 'link',
            href: 'https://proveedoresmineros.larioja.gob.ar/',
            label: {
              es: 'proveedoresmineros.larioja.gob.ar',
              en: 'proveedoresmineros.larioja.gob.ar',
            },
            external: true,
          },
          {
            type: 'text',
            text: {
              es: '.',
              en: '.',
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
    },
    category: 'comunidad',
    summary: {
      es: 'El programa contempla capacitaciones sobre minería no metalífera, gestión ambiental, seguridad laboral, desarrollo de proveedores y herramientas financieras, con el objetivo de fortalecer las capacidades locales vinculadas a la actividad minera.',
      en: 'The program includes training on non-metallic mining, environmental management, occupational safety, supplier development and financial tools, with the aim of strengthening local capacities linked to mining activity.',
    },
    image: {
      src: '/images/noticias/Capacitaciones%20Plan%20de%20minerales%20no%20metaliferos.png',
      width: 593,
      height: 797,
      alt: {
        es: 'Afiche de las capacitaciones territoriales del Plan de Minería No Metalífera.',
        en: 'Poster for the territorial training sessions of the Non-Metallic Mining Plan.',
      },
    },
    content: [
      paragraph(
        'El Ministerio de Trabajo, Empleo, Industria y Minería informó que en los próximos días dará inicio el Programa de Capacitaciones del Plan de Minerales No Metalíferos en los ocho departamentos de "Los Llanos Riojanos".',
        'The Ministry of Labor, Employment, Industry and Mining reported that the Training Program of the Non-Metallic Minerals Plan will begin in the coming days in the eight departments of "Los Llanos Riojanos".',
      ),
      paragraph(
        'En esta oportunidad, el jueves 26 de noviembre se capacitará en Ulapes y Milagro, mientras que el viernes 27 se realizará en Malanzán y Chepes. La convocatoria está destinada a comerciantes, empresas y público en general.',
        'On this occasion, training will be held on Thursday, November 26 in Ulapes and Milagro, and on Friday the 27th in Malanzán and Chepes. The call is aimed at merchants, companies and the general public.',
      ),
      paragraph(
        'De igual modo, se destacó que los asistentes se formarán en temáticas como: introducción a la Minería No Metalífera en los Llanos Riojanos, Gestión Ambiental y Uso Sostenible de Recursos Hídricos en Minería, Seguridad, Higiene y Salud Ocupacional en Minería, Desarrollo de Proveedores Mineros, Gestión Financiera y Acceso al Crédito para Emprendimientos Mineros, Régimen Legal, Laboral y Tributario Aplicado a la Actividad Minera y Herramientas Personales para la Inserción Laboral en el Sector Minero.',
        'It was also highlighted that participants will train on topics such as: introduction to Non-Metallic Mining in Los Llanos Riojanos, Environmental Management and Sustainable Use of Water Resources in Mining, Occupational Safety, Hygiene and Health in Mining, Development of Mining Suppliers, Financial Management and Access to Credit for Mining Ventures, Legal, Labor and Tax Regime Applied to Mining Activity, and Personal Tools for Labor Insertion in the Mining Sector.',
      ),
      {
        type: 'paragraph',
        parts: [
          {
            type: 'text',
            text: {
              es: 'Finalmente, se informó que está previsto antes de que termine el corriente año llegar con las capacitaciones a cada uno de los ocho departamentos de "Los Llanos". Los interesados en participar deben ingresar e inscribirse en el siguiente link: ',
              en: 'Finally, it was reported that the training sessions are expected to reach each of the eight departments of "Los Llanos" before the end of the current year. Those interested in taking part must go to the following link and register: ',
            },
          },
          {
            type: 'link',
            href: 'https://forms.gle/vid3WMhqD4tLAE3CA',
            label: {
              es: 'https://forms.gle/vid3WMhqD4tLAE3CA',
              en: 'https://forms.gle/vid3WMhqD4tLAE3CA',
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
    },
    category: 'comunidad',
    summary: {
      es: 'La entrega de certificados a los egresados de la Diplomatura en Gestión Minera destaca el trabajo conjunto entre el Gobierno provincial y las instituciones educativas para fortalecer la formación profesional y preparar recursos humanos para el desarrollo minero.',
      en: 'The presentation of certificates to the graduates of the Diploma in Mining Management highlights the joint work of the provincial government and educational institutions to strengthen professional training and prepare human resources for mining development.',
    },
    image: {
      src: '/images/noticias/Entrega%20de%20titulos%20Diplomatura%20en%20gestion%20minera%20-%20UTN.png',
      width: 1196,
      height: 670,
      alt: {
        es: 'Egresados de la Diplomatura en Gestión Minera con sus certificados en la UTN.',
        en: 'Graduates of the Diploma in Mining Management with their certificates at the UTN.',
      },
    },
    content: [
      paragraph(
        'La Universidad Tecnológica Nacional, Facultad Regional La Rioja, realizó la entrega de certificados a los egresados de la Diplomatura en Gestión Minera, una propuesta de formación que busca fortalecer los conocimientos y las capacidades profesionales vinculadas a una actividad estratégica para el desarrollo productivo de la provincia.',
        'The Universidad Tecnológica Nacional, Facultad Regional La Rioja, presented certificates to the graduates of the Diploma in Mining Management, a training program that seeks to strengthen the knowledge and professional capacities linked to an activity that is strategic for the productive development of the province.',
      ),
      paragraph(
        'Del encuentro participaron autoridades de la UTN y acompañaron el ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán, y la secretaria de Minería, Ivanna Guardia, entre otras autoridades.',
        'Authorities from the UTN took part in the meeting, joined by the Minister of Labor, Employment, Industry and Mining, Federico Bazán, and the Secretary of Mining, Ivanna Guardia, among other authorities.',
      ),
      paragraph(
        'En la oportunidad, el rector de la UTN, José Nieto, destacó la importancia de generar espacios de capacitación y formación académica que acompañen el crecimiento de la minería en La Rioja.',
        'On that occasion, the rector of the UTN, José Nieto, highlighted the importance of creating spaces for training and academic education that accompany the growth of mining in La Rioja.',
      ),
      paragraph(
        'Por su parte, el ministro Bazán expresó: "es un gran orgullo lograr la finalización de esta diplomatura ya que confiamos en que el desarrollo minero puede convertirse, en el mediano y largo plazo, en una locomotora que impulse otros sectores de la economía provincial".',
        'For his part, Minister Bazán said: "it is a great source of pride to complete this diploma program, because we trust that mining development can become, in the medium and long term, a locomotive that drives other sectors of the provincial economy."',
      ),
      paragraph(
        'De igual modo, los egresados compartieron sus experiencias y valoraron la diplomatura como una herramienta para continuar creciendo profesional y personalmente. También destacaron la importancia de sumar conocimientos y oportunidades de capacitación en una actividad con gran potencial para la provincia.',
        'The graduates likewise shared their experiences and valued the diploma program as a tool for continuing to grow professionally and personally. They also highlighted the importance of adding knowledge and training opportunities in an activity with great potential for the province.',
      ),
      paragraph(
        'Asimismo, la secretaria Ivanna Guardia manifestó: "que se hable de minería y la comunidad se capacite en el tema es algo muy importante e histórico en La Rioja y es reflejo del trabajo articulado entre instituciones educativas, las comunidades y el Gobierno provincial".',
        'Secretary Ivanna Guardia also said: "talking about mining and having the community train on the subject is something very important and historic in La Rioja, and it reflects the coordinated work of educational institutions, communities and the provincial government."',
      ),
      paragraph(
        'La realización de esta diplomatura representa un paso importante para fortalecer el vínculo entre educación, formación profesional y desarrollo productivo, promoviendo más oportunidades de capacitación y preparando recursos humanos para los desafíos que plantea el crecimiento de la actividad minera en La Rioja.',
        'Holding this diploma program is an important step toward strengthening the link between education, professional training and productive development, promoting more training opportunities and preparing human resources for the challenges posed by the growth of mining activity in La Rioja.',
      ),
    ],
  },
  {
    slug: 'bypass-guandacol',
    title: {
      es: 'El bypass de Guandacol avanza con financiamiento y plazos definidos.',
      en: 'The Guandacol bypass moves forward with financing and defined timelines.',
    },
    category: 'inversiones',
    summary: {
      es: 'El acuerdo establece las condiciones para licitar y construir un bypass de aproximadamente cuatro kilómetros que conectará las rutas 40 y 506. La obra será financiada por Vicuña y prevé oportunidades para empresas y trabajadores riojanos.',
      en: 'The agreement sets the conditions to tender and build a bypass of approximately four kilometers that will connect routes 40 and 506. The work will be financed by Vicuña and is expected to create opportunities for Riojan companies and workers.',
    },
    image: {
      src: '/images/noticias/Construcci%C3%B3n%20del%20bypass%20de%20Guandacol.png',
      width: 1049,
      height: 695,
      alt: {
        es: 'Encuentro de autoridades por el acuerdo del bypass de Guandacol.',
        en: 'Meeting of authorities for the Guandacol bypass agreement.',
      },
    },
    content: [
      paragraph(
        'La obra, de aproximadamente cuatro kilómetros de extensión, conectará la Ruta Nacional 40 con la Ruta Provincial 506 y permitirá desviar el tránsito pesado asociado al proyecto minero fuera del área urbana de Guandacol. Será financiada íntegramente por Vicuña y el proceso licitatorio estará abierto a empresas radicadas en La Rioja, generando oportunidades para trabajadores y proveedores locales.',
        'The work, approximately four kilometers long, will connect National Route 40 with Provincial Route 506 and will make it possible to divert the heavy traffic associated with the mining project away from the urban area of Guandacol. It will be financed entirely by Vicuña, and the tender process will be open to companies based in La Rioja, creating opportunities for local workers and suppliers.',
      ),
      paragraph(
        'El Gobierno de La Rioja, la empresa Vicuña y el municipio de Coronel Felipe Varela concretaron un acuerdo que establece las condiciones para avanzar con la licitación y posterior construcción del bypass de Guandacol, una obra de infraestructura vial largamente esperada por la comunidad de esa localidad.',
        'The Government of La Rioja, the company Vicuña and the municipality of Coronel Felipe Varela reached an agreement that sets the conditions to move forward with the tender and subsequent construction of the Guandacol bypass, a road infrastructure work long awaited by the community of that locality.',
      ),
      paragraph(
        'Del encuentro participaron el gobernador Ricardo Quintela; el ministro de Trabajo, Empleo, Industria y Minería, Federico Bazán; el intendente de Coronel Felipe Varela, Hugo Páez; y el titular de la Administración Provincial de Vialidad, Jorge Escudero. En representación de Vicuña estuvieron presentes José Morea, Country Director, y Norma Ramiro, directora de Asuntos Corporativos.',
        'The meeting was attended by Governor Ricardo Quintela; the Minister of Labor, Employment, Industry and Mining, Federico Bazán; the mayor of Coronel Felipe Varela, Hugo Páez; and the head of the Administración Provincial de Vialidad, Jorge Escudero. Representing Vicuña were José Morea, Country Director, and Norma Ramiro, Corporate Affairs Director.',
      ),
      paragraph(
        'La obra tiene como objetivo reducir la circulación de vehículos pesados por el área urbana de Guandacol, mejorar las condiciones de seguridad vial para los vecinos y usuarios de las rutas, y facilitar el acceso al proyecto Vicuña, ubicado en la provincia de San Juan.',
        'The work aims to reduce the circulation of heavy vehicles through the urban area of Guandacol, improve road safety conditions for residents and road users, and facilitate access to the Vicuña project, located in the province of San Juan.',
      ),
      paragraph(
        'El ministro Federico Bazán explicó que el convenio es el resultado de un trabajo conjunto que se viene desarrollando desde hace tiempo y que tuvo como antecedente la reunión que mantuvo el gobernador Ricardo Quintela, hace aproximadamente tres semanas, con las máximas autoridades de Vicuña en Argentina.',
        'Minister Federico Bazán explained that the agreement is the result of joint work that has been under way for some time, and that it followed the meeting Governor Ricardo Quintela held, approximately three weeks earlier, with the highest authorities of Vicuña in Argentina.',
      ),
      paragraph(
        'En ese sentido, destacó que en el convenio "específicamente ya se acuerdan los términos y el avance concreto, con tiempos, de una obra reclamada, esperada, que se va a desarrollar en Guandacol".',
        'In that regard, he stressed that the agreement "specifically already sets the terms and the concrete progress, with timelines, of a requested and awaited work that will be carried out in Guandacol."',
      ),
      paragraph(
        'Asimismo, puso de relieve la voluntad de las partes involucradas para avanzar hacia el inicio de los trabajos.',
        'He also highlighted the willingness of the parties involved to move toward the start of the works.',
      ),
      paragraph(
        'Por su parte, José Morea, Country Director de Vicuña, explicó que el acuerdo permitirá avanzar con la licitación y construcción del bypass. "La firma del acuerdo que sucedió hoy era un paso necesario y fundamental para poder encarar esta licitación y empezar con las obras lo antes posible", sostuvo.',
        'For his part, José Morea, Country Director of Vicuña, explained that the agreement will make it possible to move forward with the tender and construction of the bypass. "The signing of the agreement that took place today was a necessary and fundamental step in order to take on this tender and start the works as soon as possible," he said.',
      ),
      heading(
        'Financiamiento y oportunidades para empresas riojanas',
        'Financing and opportunities for Riojan companies',
      ),
      paragraph(
        'En el marco del convenio, Vicuña estará a cargo del financiamiento integral y la supervisión de la construcción del bypass. El proceso licitatorio estará abierto a empresas radicadas en La Rioja, de acuerdo con los procedimientos de contratación de la compañía.',
        'Under the agreement, Vicuña will be responsible for the full financing and supervision of the construction of the bypass. The tender process will be open to companies based in La Rioja, in accordance with the company contracting procedures.',
      ),
      paragraph(
        'Morea destacó que esta modalidad permitirá generar oportunidades tanto para trabajadores como para proveedores locales.',
        'Morea stressed that this approach will create opportunities for both local workers and local suppliers.',
      ),
      paragraph(
        'Se prevé que la construcción comience durante el primer trimestre de 2027, una vez que el convenio entre en vigencia tras su ratificación por parte de la Legislatura provincial y se aseguren los permisos correspondientes y la disponibilidad de los terrenos. El plazo estimado de construcción es de diez meses.',
        'Construction is expected to begin during the first quarter of 2027, once the agreement enters into force after its ratification by the provincial Legislature and the corresponding permits and the availability of the land are secured. The estimated construction period is ten months.',
      ),
      heading(
        'Hacia un acuerdo de cooperación más amplio',
        'Toward a broader cooperation agreement',
      ),
      paragraph(
        'En paralelo, el Gobierno de La Rioja y Vicuña mantienen instancias de diálogo orientadas a avanzar hacia un acuerdo de cooperación más amplio.',
        'In parallel, the Government of La Rioja and Vicuña are maintaining talks aimed at moving toward a broader cooperation agreement.',
      ),
      paragraph(
        '"Seguiremos trabajando con el gobernador y sus equipos en este diálogo constructivo que venimos llevando para avanzar hacia un acuerdo de cooperación más amplio a la brevedad", expresó Morea.',
        '"We will continue working with the governor and his teams in this constructive dialogue that we have been carrying forward, in order to move toward a broader cooperation agreement as soon as possible," Morea said.',
      ),
    ],
  },
]

export function textForLanguage(text: LocalizedText, language: string): string {
  return language.startsWith('en') ? text.en : text.es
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
