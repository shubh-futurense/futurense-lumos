// Structured data (JSON-LD) from the live IIT Jodhpur PG Diploma / M.Tech in AI page, copied as-is.
export const iitjAiSchema = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id":
          "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call#course",
        name: "PG Diploma and MTech in Artificial Intelligence",
        description:
          "Become the Full Stack Artificial Intelligence Engineer every modern team needs. 12-month program designed for working professionals with no GATE requirement, featuring Machine Learning, Deep Learning, NLP, Computer Vision, and GenAI.",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.7",
          reviewCount: "250",
          bestRating: "5",
          worstRating: "1",
          itemReviewed: {
            "@type": "Course",
            name: "PG Diploma and MTech in Artificial Intelligence",
            description:
              "12-month postgraduate program in Artificial Intelligence from IIT Jodhpur.",
          },
        },
        provider: {
          "@type": "CollegeOrUniversity",
          name: "Indian Institute of Technology Jodhpur",
          url: "https://www.iitj.ac.in/",
          sameAs: [
            "https://www.linkedin.com/school/iit-jodhpur/",
            "https://twitter.com/iitjodhpur",
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jodhpur",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
        },
        educationalLevel: "Postgraduate",
        timeRequired: "P12M",
        numberOfCredits: 18,
        courseCode: "PGD-AI-2026",
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Blended",
          courseSchedule: {
            "@type": "Schedule",
            duration: "P12M",
            startDate: "2026-08-01",
            repeatFrequency: "Weekly",
          },
          instructor: [
            {
              "@type": "Person",
              name: "Prof. Anil Kumar Tiwari",
              jobTitle: "Professor, Department of Electrical Engineering",
              affiliation: "IIT Jodhpur",
              description:
                "Distinguished expert in image processing, video coding, and signal processing",
            },
          ],
        },
        occupationalCredentialAwarded: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Postgraduate Diploma",
          recognizedBy: {
            "@type": "Organization",
            name: "Indian Institute of Technology Jodhpur",
          },
        },
        offers: {
          "@type": "Offer",
          price: "335000",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call",
          validFrom: "2026-01-01",
          priceValidUntil: "2026-05-09",
        },
        applicationDeadline: "2026-05-09",
        availableLanguage: "en",
        inLanguage: "en-IN",
        teaches: [
          "Machine Learning",
          "Artificial Intelligence",
          "Deep Learning",
          "Natural Language Understanding",
          "Computer Vision",
          "Generative AI",
          "ML-Ops",
          "DL-Ops",
          "Autonomous Systems",
          "GPU Programming",
          "Cyber Security",
          "Blockchain",
          "Augmented Reality and Virtual Reality",
        ],
        educationalCredentialAwarded: "PG Diploma in Artificial Intelligence",
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "Working Professional",
          audienceType:
            "Software Engineers, Data Scientists, ML Practitioners, AI Engineers",
        },
        coursePrerequisites: [
          "BTech Degree / BSc / BCA + MSc / MCA / Master's degree in science or STEM field",
          "Minimum 50% marks in undergraduate or postgraduate degree",
          "Minimum 1 year of industry experience",
          "Programming experience (Python preferred) and logical reasoning",
        ],
        financialAid: {
          "@type": "FinancialProduct",
          name: "Education Loan",
          provider: [
            {
              "@type": "BankOrCreditUnion",
              name: "HDFC Bank",
            },
            {
              "@type": "BankOrCreditUnion",
              name: "ICICI Bank",
            },
            {
              "@type": "BankOrCreditUnion",
              name: "Axis Bank",
            },
            {
              "@type": "Organization",
              name: "Propelld",
            },
            {
              "@type": "Organization",
              name: "Avanse",
            },
            {
              "@type": "BankOrCreditUnion",
              name: "IDFC Bank",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the PG Diploma in Artificial Intelligence program all about?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The PG Diploma in Artificial Intelligence is a specialized program crafted by the faculty at IIT Jodhpur in collaboration with global Data Science and Engineering schools, along with insights from industry experts. This program is highly industry-oriented, aiming to provide students with the skills required for upcoming data-focused job roles, with a particular focus on AI-driven technology stacks.",
            },
          },
          {
            "@type": "Question",
            name: "Why this program NOW?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "With the emergence of generative AI, demand for proficient data professionals equipped with Artificial Intelligence skills has skyrocketed. A career in Artificial Intelligence offers a 3x higher salary than other jobs. Artificial Intelligence is essential in Cloud computing, AI, and machine learning, serving as the cornerstone for building and maintaining infrastructure supporting these technologies.",
            },
          },
          {
            "@type": "Question",
            name: "How is it different from other programs? (PG Diploma vs PG Certification)",
            acceptedAnswer: {
              "@type": "Answer",
              text: "This is India's 1st PG Diploma program designed after the emergence of Generative AI. Key differences: PG Diploma is a core academic program that awards academic credits (Certification doesn't). PG Diploma awards an actual diploma (Certification provides only a certificate). PG Diploma fees include no GST and payment is made directly to IIT (Certification includes GST). PG Diploma is taught by IIT Jodhpur faculty (Certification by guest faculty).",
            },
          },
          {
            "@type": "Question",
            name: "Who is this program for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The program is ideal for: (1) Those aspiring for a high-growth career in data science, ML, or Artificial Intelligence, (2) Looking for managerial roles, (3) Individuals with a background in programming/software/technology and at least 1 year of industry experience.",
            },
          },
          {
            "@type": "Question",
            name: "How can I apply to the PG Diploma in Artificial Intelligence Program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The application is available online on the program page.",
            },
          },
          {
            "@type": "Question",
            name: "When will the application process for the program start?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The application process for IIT Jodhpur's PG Diploma in Artificial Intelligence program has already begun. Limited seats available. Application deadline is May 9, 2026.",
            },
          },
          {
            "@type": "Question",
            name: "Will I be able to call myself an IITian after completion of this course?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You will: (1) Attend the same convocation as regular graduates, (2) Receive an IIT Jodhpur student ID card, (3) Get your own IIT Jodhpur email address, (4) Receive the same degree as regular PG Diploma and M.Tech students, (5) Participate in campus immersion (5-7 days per academic year), (6) Gain IIT alumni status and access to the IIT Network.",
            },
          },
          {
            "@type": "Question",
            name: "Do a Post-Graduate Diploma and M.Tech in Artificial Intelligence hold equal value & status compared to other full-time programs from IIT Jodhpur?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, the Post-graduate Diploma in Artificial Intelligence holds an equivalent value and status. This program awards academic credits and maintains the same level of rigor as a regular degree program. While the mode of teaching is in executive mode, the degree you get will be the same as a regular degree.",
            },
          },
          {
            "@type": "Question",
            name: "Can the Diploma issued by IIT Jodhpur be submitted for government jobs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, the program provides expertise across Data Science and Engineering, valuable for high-growth startups, multinational companies, and government jobs.",
            },
          },
          {
            "@type": "Question",
            name: "Will the IIT Jodhpur faculty take my classes?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, the majority of your online classes will be taught by IIT Jodhpur faculty. You'll also have Masterclass sessions with industry experts to stay updated on industry trends and make valuable connections.",
            },
          },
          {
            "@type": "Question",
            name: "What is the Campus Immersion?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Campus Immersion is conducted once per academic year for 5-7 days at IIT Jodhpur. Students are required to attend only one immersion program each academic year. During immersion, you experience live classroom sessions, interact with IIT Jodhpur faculty, and engage in peer learning and project activities. The policies regarding campus immersion are subject to review and final approval by IIT Jodhpur.",
            },
          },
          {
            "@type": "Question",
            name: "What if I can't take 5-7 days of leave at a stretch from my office for the Campus Immersion?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Campus Immersion typically starts on a weekend and extends to the following week, so enrolled students will need to take leave for only 5-7 working days during each immersion.",
            },
          },
          {
            "@type": "Question",
            name: "Will hostel accommodation be provided for outstation candidates from different states?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Hostel accommodation may be provided during the campus visit, subject to availability.",
            },
          },
          {
            "@type": "Question",
            name: "Can I attend Campus Immersion sessions online in case of a medical emergency?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Attendance at campus immersion sessions in person is mandatory. However, in exceptional cases like a medical emergency, the decision to attend online will be at the discretion of the program directors.",
            },
          },
          {
            "@type": "Question",
            name: "What are the key benefits of the program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Key benefits: (1) IIT Alumni status and opportunity to join the global IIT Alumni network, (2) Campus immersion once per academic year for 5-7 days, (3) Academic Degree (not just a certificate), (4) Industry-relevant curriculum integrated with Generative AI, (5) Become a Full-stack AI professional, (6) Mentorship by ex-MAANG experts.",
            },
          },
          {
            "@type": "Question",
            name: "What are the eligibility criteria for PG Diploma?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Eligibility: (1) UG Qualifications: B.Tech, BSc/BCA + MSc/MCA/Master's Degree in Science or related field, (2) Minimum 50% marks in UG/PG, (3) Minimum 1 year of industry experience in a related field.",
            },
          },
          {
            "@type": "Question",
            name: "Is there a selection process?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Process includes: (1) Document Review and Verification, (2) Pre-screen Exam Score Review, (3) Application Processing Fees, (4) Receive Admission Approval Letter, (5) Full Payment of Program Fee, (6) Enrollment.",
            },
          },
          {
            "@type": "Question",
            name: "What are the documents to be submitted for the application?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Required documents: (1) Application Form, (2) ID Proof, (3) Class 10th and 12th Marksheets & Certificates, (4) College Final Year Marksheet and Degree Certificates, (5) Work Experience Certificates, (6) Passport Size Photograph.",
            },
          },
          {
            "@type": "Question",
            name: "Will there be any pre-screen exams for enrolling in the program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, the pre-screen exam assesses knowledge in areas like Data Interpretation, Statistics Foundation, and Programming Logic. A minimum of 50% marks in the pre-screen exam is required for eligibility for program admission.",
            },
          },
          {
            "@type": "Question",
            name: "Should I have experience in coding to qualify the pre-screening exam?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, a basic level of coding knowledge is necessary to clear the pre-screening exam.",
            },
          },
          {
            "@type": "Question",
            name: "How rigorous is this course, and how many hours will I need to invest every week beyond the lecture hours?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The course is rigorous, aligning with IIT Jodhpur's full-time programs. Allocate 12-14 hours weekly for live sessions, labs, videos, readings, quizzes, and interactions. Additionally, plan for 5-7 extra hours per week for homework and self-study.",
            },
          },
          {
            "@type": "Question",
            name: "When do the classes commence?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The classes will commence in August 2026 (Tentative).",
            },
          },
          {
            "@type": "Question",
            name: "What will be the class timings?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentative schedule: Classes are scheduled on Fridays (late evenings), Saturdays, and Sundays, subject to faculty availability. Final timings will be communicated during orientation. Attendance is mandatory and contributes to your GPA. Session recordings will be accessible on the LMS based on faculty discretion.",
            },
          },
          {
            "@type": "Question",
            name: "How will the examination be conducted?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The mode of examination is decided by IIT Jodhpur. Students must comply with exam policies, either online or in-person at centers identified by IIT Jodhpur.",
            },
          },
          {
            "@type": "Question",
            name: "What is the Futurense Bridge Course?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You will receive access to a bridge course covering: (1) Maths Refresher, (2) Programming Foundations, (3) Databases with MySQL, (4) Machine Learning Essentials, (5) GenAI, Agentic AI, and Prompt Engineering. Worth ₹29,000 and included free with enrollment. Must be completed before core classes begin.",
            },
          },
          {
            "@type": "Question",
            name: "What is the Curriculum Overview?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Year 1 covers: Machine Learning, Artificial Intelligence, Optimization, Advanced Data Structures, ML-Ops, Deep Learning, DL-Ops, Program Electives, Intellectual Property, Technical Communication, Advanced AI/Autonomous Systems, Ethics. Year 2 covers: MTech Projects, Program Electives, Open Electives, System Engineering and Project Management. IIT Jodhpur is finalizing the academic structure. Detailed curriculum will be shared closer to program commencement.",
            },
          },
          {
            "@type": "Question",
            name: "Can the degree certificate be submitted for government jobs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, the degree certificate will be acceptable for appearing in any Government exam or job interview.",
            },
          },
          {
            "@type": "Question",
            name: "I have done my graduation/AMIE from the Institution of Engineers (IE INDIA). Is that allowed for admission?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, graduation from the Institution of Engineers (IE INDIA) is allowed for admission.",
            },
          },
          {
            "@type": "Question",
            name: "Will I be eligible for a PhD Admission after completing this M.Tech or PGD AI course?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, holders of this degree are eligible to apply for a Ph.D. at IIT Jodhpur. For eligibility purposes, this will rank the same as any other M.Tech Program.",
            },
          },
          {
            "@type": "Question",
            name: "Is there any scholarship available for this program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No, there is no scholarship available for this program.",
            },
          },
          {
            "@type": "Question",
            name: "How will a PG Diploma help my career?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Career advantages: 38% higher ROI than Certification, 45% rise in Career Growth over 5 years, 53% higher demand in the Job Market, 37% average Salary increase.",
            },
          },
          {
            "@type": "Question",
            name: "What is the Return on Investment (RoI) factor?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Investment: 1 Year of Study, ₹3.35 lakhs. Potential Returns: AI Solutions Architect ₹36+ LPA, AI Product Manager ₹29+ LPA, AI Research Scientist ₹20+ LPA.",
            },
          },
          {
            "@type": "Question",
            name: "How will Futurense help when it comes to placement?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Futurense has a strong placement track record. Examples: Abhishruti Mandal grew from 1.2 LPA to 22.3 LPA (1150% hike), Nidhi Chawla from 6 LPA to 22.3 LPA (273% hike), Ayush Mehra from 4 LPA to 13.4 LPA (220% hike), Sai Jillewar from 7.5 LPA to 18 LPA (140% hike).",
            },
          },
          {
            "@type": "Question",
            name: "What are the eligibility criteria for M.Tech?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "M.Tech eligibility: (1) UG Qualifications: B.Tech, BSc/BCA + MSc/MCA/Master's Degree in Science or related field, (2) Minimum 60% marks in UG/PG, (3) Minimum 2 years of industry experience in a related field.",
            },
          },
          {
            "@type": "Question",
            name: "How to secure direct admission to M.Tech?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Complete M.Tech in Fast Track Mode (1 year) based on PG Diploma performance. Minimum 6 CGPA required in PGD courses. Upon PGD completion, 24 credits transfer towards IIT Jodhpur M.Tech in AI. Total M.Tech credits are 56, so only 32 more credits needed for M.Tech degree.",
            },
          },
          {
            "@type": "Question",
            name: "What will be the difference between a regular M.Tech & Executive M.Tech program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The only difference is the mode of teaching (Online vs Classroom). Executive M.Tech classes are delivered in online mode. Credit requirements are the same.",
            },
          },
          {
            "@type": "Question",
            name: "As it's an Executive M.Tech Program, if for some reason I leave my job, will it affect this program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. You can still continue this program even if you leave your job.",
            },
          },
          {
            "@type": "Question",
            name: "What is the fees of the program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Program fee is ₹3,35,000 (includes ₹10,000 application fee which is strictly non-refundable). Administrative fee is ₹20,000 (includes lodging but excludes meals; separate from program fees). No GST applicable.",
            },
          },
          {
            "@type": "Question",
            name: "What is the payment schedule and process?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Payment is due within the deadline mentioned in the provisional offer letter, directly through IIT Jodhpur's checkout page. Loan candidates may have different payment processes.",
            },
          },
          {
            "@type": "Question",
            name: "Can I self fund this program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, if your family is funding you or you have your own savings, you can self-fund a portion or the entire course fees.",
            },
          },
          {
            "@type": "Question",
            name: "Does Futurense help with loans?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Futurense has partnered with Propelld, Avanse, IDFC and ICICI to ensure financial barriers do not hinder individuals from realising their dream of becoming an IITian.",
            },
          },
          {
            "@type": "Question",
            name: "When does my loan repayment start?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "There is no moratorium period as it's specifically for working professionals. EMI starts once the loan is disbursed to IIT.",
            },
          },
          {
            "@type": "Question",
            name: "What is the interest rate on the loans?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Interest rates vary depending on the monthly repayment scheme. We will connect you with banking partners to determine which options best match your profile. Note: Interest rates in India have increased significantly over the last 2 years. In this context, the rate of interest on unsecured loans offered by these financing partners is very reasonable and competitive.",
            },
          },
          {
            "@type": "Question",
            name: "What are the documents I should keep handy for loan application?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Student's Documents: (1) PAN, (2) Identity Proof. Income Documents: (1) Latest 3 Months Detailed Bank Statement till date, (2) Latest 3 Months Payslips.",
            },
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://futurense.com/#organization",
        name: "Futurense Technologies",
        url: "https://futurense.com",
        logo: {
          "@type": "ImageObject",
          url: "https://futurense.com/logo.png",
        },
        sameAs: [
          "https://www.instagram.com/futurensetech",
          "https://www.linkedin.com/company/futurense-technologies/",
          "https://x.com/futurense",
          "https://www.youtube.com/@FuturenseTechnologies",
          "https://www.facebook.com/futurensetech/",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8908620082",
          contactType: "Admissions",
          email: "info@futurense.com",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id":
          "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://futurense.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "IIT Jodhpur",
            item: "https://futurense.com/iit-jodhpur",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "PG Diploma & MTech in Artificial Intelligence",
            item: "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call",
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id":
          "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call#webpage",
        url: "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call",
        name: "PG Diploma & MTech in Artificial Intelligence - IIT Jodhpur",
        description:
          "Join IIT Jodhpur's PG Diploma & MTech in AI. No GATE required. Learn ML, Deep Learning, NLP & GenAI. Alumni status + MTech pathway. Apply by May 9, 2026.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": "https://futurense.com/#website",
        },
        breadcrumb: {
          "@id":
            "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call#breadcrumb",
        },
        datePublished: "2025-01-01",
        dateModified: "2026-05-08",
      },
      {
        "@type": "WebSite",
        "@id": "https://futurense.com/#website",
        url: "https://futurense.com",
        name: "Futurense",
        publisher: {
          "@id": "https://futurense.com/#organization",
        },
      },
      {
        "@type": "Event",
        name: "PG Diploma in Artificial Intelligence - Application Deadline",
        startDate: "2026-05-09",
        endDate: "2026-05-09",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        location: {
          "@type": "VirtualLocation",
          url: "https://futurense.com/iit-jodhpur/pg-diploma-and-mtech-in-artificial-intelligence-book-a-call",
        },
        description:
          "Application deadline for IIT Jodhpur PG Diploma in Artificial Intelligence program",
        organizer: {
          "@id": "https://futurense.com/#organization",
        },
      },
      {
        "@type": "EducationalOrganization",
        name: "Futurense UNI",
        description:
          "Official partner of IIT Jodhpur for PG Diploma and MTech in Artificial Intelligence Program",
        url: "https://futurense.com/uni",
        parentOrganization: {
          "@id": "https://futurense.com/#organization",
        },
      },
    ],
  },
];
