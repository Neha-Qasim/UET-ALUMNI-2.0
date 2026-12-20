// Data for the pages written by Moiza (the header/footer/nav data comes from the backend /api/settings)
export const ALUMNI_EMAIL = "alumni@uettaxila.edu.pk";
export const ALUMNI_PHONE = "+92-51-9047-444";
export const ALUMNI_PHONE_HREF = "tel:+92519047444";

const EC = "/images/Alumni/Executive Committee/";
export const COMMITTEE = [
  { name: "Engr. Dr. Mansoor Ahmad Baluch", batch: "1993 – Civil", role: "President", photo: EC + "MansoorAhmadBaluch.png",
    links: { email: "mansoor.baluch@uettaxila.edu.pk", linkedin: "https://www.linkedin.com/in/mansoorbaluch/" } },
  { name: "Engr. Prof. Dr. Imran Hafeez", batch: "2005 – PhD Civil", role: "Vice President", photo: EC + "ImranHafeez.png",
    links: { email: "imran.hafeez@uettaxila.edu.pk", linkedin: "https://www.linkedin.com/in/imran-hafeez-30184538/", facebook: "https://www.facebook.com/p/Imran-Hafeez-100070782936963/" } },
  { name: "Engr. Prof. Dr. Ayub Elahi", batch: "1993 – Civil", role: "General Secretary", photo: EC + "AyubElahi.png",
    links: { email: "ayub.elahi@uettaxila.edu.pk", linkedin: "https://www.linkedin.com/in/prof-dr-ayub-elahi-a2979122/" } },
  { name: "Engr. Abdul Rehman", batch: "2011 – Mechanical", role: "Finance Secretary", photo: EC + "AbdulRehman.png",
    links: { email: "abdul.rehman@uettaxila.edu.pk", facebook: "https://www.facebook.com/share/1ELVfBygKq/" } },
  { name: "Engr. Suleman Azhar", batch: "2017 – Civil", role: "Joint Secretary", photo: EC + "SulemanAzhar.png",
    links: { email: "17-CE-32@alumni.uettaxila.edu.pk", linkedin: "https://www.linkedin.com/in/engrsulemanazhar639/" } },
  { name: "Engr. Dr. Hammad Raza", batch: "2008 – Civil", role: "Executive Secretary", photo: EC + "HammadRaza.png",
    links: { email: "hammad.raza@uettaxila.edu.pk", facebook: "https://www.facebook.com/share/1PivLxu5CZ/" } },
  { name: "Engr. Ishtiaq Ahmed Malik", batch: "1996 – Civil", role: "Alumni Representative from Industry", photo: EC + "IshtiaqAhmedMalik.jpg",
    links: { email: "ishtiaq.fast@gmail.com", linkedin: "https://www.linkedin.com/in/ishtiaq-ahmed-malik-1a35a044/" } },
];

const SS = "/images/Alumni/SuccessStories/";
export const STORIES = [
  { id: "abdul", name: "Abdul Qadeer", image: SS + "AbdulQadeer.png",
    details: "Abdul Qadeer completed his B.Sc. in Civil Engineering at UET Taxila in 1983 and began his professional career that year. He is currently working at Berkeley Associates (Pvt.) Ltd., Islamabad." },
  { id: "muddassir", name: "Muddassir Ahmad", image: SS + "MuddassirAhmad.png",
    details: "Muddassir Ahmad belongs to the 1998 batch of the Mechanical Engineering Department at UET Taxila. He is currently working as a Deputy Chief Engineer in the cement and stimulation industry." },
  { id: "qurat", name: "Dr. Qurat ul Ain", image: SS + "Dr.QuratulAin.png",
    details: "Dr. Qurat ul Ain holds a PhD in Software Engineering from the University of York. She is currently engaged in research at Rolls-Royce plc" },
  { id: "tajammul", name: "Tajammul John Munir", image: SS + "TajammulJohnMunir.png",
    details: "Tajammul John Munir is currently working as Chief Engineer at FC College, Lahore. Tajammul holds an MSc degree in Environmental Engineering from the University of Engineering and Technology, Taxila." },
  { id: "atif", name: "Atif Irfan Shaikh", image: SS + "AtifIrfanShaikh.png",
    details: "Atif Irfan Shaikh is a Civil Engineer with approximately three decades of experience in the construction industry. The last we know about him is that He is working as a Project Management Professional associated with PMI." },
  { id: "marriam", name: "Marriam Nawaz", image: SS + "MarriamNawaz.png",
    details: "Marriam Nawaz is a lecturer at the University of Engineering and Technology, Taxila. She has been recognised among the world's top 2% scientists by Stanford University.\nPreviously, she worked as a Programmer at UET Taxila from. Before that, she worked as a Research Associate at COMSATS Institute of Information Technology, Pakistan." },
];

const GC = "/images/Alumni/generouscontributions/";
const IFTAR = "Generously contributed towards the iftar dinner arranged by the Alumni Association for hostel students.";
export const CONTRIBUTORS = [
  { name: "Muhammad Zahoor", batch: "82-ME-02", designation: "Ex-General Manager, SNGPL", photo: GC + "MuhammadZahoor.jpg",
    text: "Generously contributed scholarships for the top three final-semester students of Civil, Electrical, Mechanical, Computer and Telecom technology." },
  { name: "Muhammad Khalid", batch: "78-CE-36", photo: GC + "MuhammadKhalid.jpg", text: IFTAR },
  { name: "Shahid Saleem", batch: "82-CE-18", designation: "Consultant, PCSIR", photo: null, text: IFTAR },
];

export const ELECTION_DOCS = [
  { title: "Alumni Association Executive Committee (2026-2029)", file: "Alumni Association Executive Committee (2026-29).pdf" },
  { title: "Final List of Candidates Alumni Association Elections (2026-2029)", file: "Final-List-of-Candidates-Alumni-Association-Elections-(2026-2029).pdf" },
  { title: "Provisional List of Candidates (2026-2029)", file: "Provisional List of Candidates (2026-2029).pdf" },
  { title: "Nomination Paper for Alumni Association Elections-2026", file: "Nomination Paper for Alumni Association Elections-2026.pdf" },
  { title: "Alumni Association Election Schedule (2026-2029)", file: "Alumni Association Election Schedule (2026-2029).pdf" },
];
