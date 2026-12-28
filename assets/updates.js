// Kalp Shodh public website • Content you can update without changing index.html.
// Use only material cleared for public display. Save new images in the assets folder.
// Enclose text in double quotes. Separate entries in a list with commas.
window.kalp = {
  email: "kalpshodhofficial@gmail.com",
  phone: "8989903101",
  // Use a short category, a headline, and the destination tab.
  notices: [
    {tag:"Research assistance", title:"Get feedback on your research plan or manuscript", page:"assistance"},
    {tag:"Workshops", title:"Revisit the research design and publication workshops", page:"workshops"},
    {tag:"Journals", title:"Two journals are planned in psychology and social science", page:"journals"}
  ],
  internshipStatus: "Applications are currently closed.",
  internshipInfo: "The next announcement will include eligibility, dates, supervision arrangements and application instructions.",
  // When applications open, paste the full https application link between the quotes below.
  internshipLink: "",
  // To add a team member, fill in the corresponding fields, e.g. photo:"assets/director.jpg".
  team: [
    {role:"Director", name:"", bio:"", photo:""},
    {role:"Team member", name:"", bio:"", photo:""},
    {role:"Team member", name:"", bio:"", photo:""},
    {role:"Team member", name:"", bio:"", photo:""}
  ],
  // Use dec for the publication workshop or nov for research design.
  // To add a screenshot replace "" with "assets/your-file.jpg".
  workshops: [
    {id:"dec", short:"Journal publication", date:"19–20 December 2026", title:"Mastering Scopus-Indexed Journal Publication", subtitle:"From manuscript preparation to journal acceptance", speaker:"Dr. Gyanesh Kumar Tiwari", affiliation:"Department of Psychology, Manipur University", poster:"assets/scopus-december-2026.webp",
     days:[
       {title:"Preparing a manuscript", text:"Participants examined a sample manuscript, identified research gaps and discussed how indexing, quartiles and journal metrics inform publishing decisions.", screenshot:""},
       {title:"Choosing a journal and submitting", text:"Participants checked a journal’s indexing, drafted a cover letter and worked through submission, peer review and ethical responses to reviewers.", screenshot:""}
     ]},
    {id:"nov", short:"Research design", date:"28–29 November 2026", title:"Designing Your Research", subtitle:"From questions to methods", speaker:"Dr. Kaushlendra Mani Tripathi", affiliation:"Amity Institute of Psychology and Allied Sciences, Amity University, Noida", poster:"assets/research-workshop-poster.jpg",
     days:[
       {title:"Questions and foundations", text:"Participants turned a broad interest into a research question and explored how assumptions about knowledge and evidence shape a study.", screenshot:""},
       {title:"Matching questions to methods", text:"Participants compared qualitative, quantitative and mixed methods and prepared a short plan for sampling, data collection and analysis.", screenshot:""}
     ]}
  ],
  testimonials: [
    // Add approved comments here using the following format, removing the leading slashes.
    // {quote:"Approved quotation", name:"Approved attribution", workshop:"dec"},
    // {quote:"Approved quotation", name:"Approved attribution", workshop:"nov"}
  ]
};
