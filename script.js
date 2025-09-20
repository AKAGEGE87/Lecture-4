const company = {
  name: "TechNova Solutions",
  headquarters: "Tbilisi",
  departments: {
    development: {
      manager: "Nino Beridze",
      teams: [
        {
          teamName: "Frontend",
          members: [
            {
              name: "Nika",
              role: "Developer",
              salary: 2000,
              projects: ["Website Redesign", "Landing Page"]
            },
            {
              name: "Ana",
              role: "Intern",
              salary: 800,
              projects: ["Landing Page"]
            }
          ]
        },
        {
          teamName: "Backend",
          members: [
            {
              name: "Luka",
              role: "Developer",
              salary: 2200,
              projects: ["API System", "Database Migration"]
            },
            {
              name: "Mariam",
              role: "Lead Developer",
              salary: 3000,
              projects: ["API System"]
            }
          ]
        }
      ]
    },
    marketing: {
      manager: "Giorgi Mchedlidze",
      teams: [
        {
          teamName: "Digital Marketing",
          members: [
            {
              name: "Dato",
              role: "SEO Specialist",
              salary: 1500,
              projects: ["Google Ads", "SEO Audit"]
            },
            {
              name: "Salome",
              role: "Content Creator",
              salary: 1300,
              projects: ["Blog Posts", "Email Campaign"]
            }
          ]
        }
      ]
    }
  }
};

// Print the company name in uppercase and the headquarters in lowercase.
const companyName = company.name.toUpperCase();
console.log(`Company Name: ${companyName}`);
const headquarters = company.headquarters.toLowerCase();
console.log(`Headquarters: ${headquarters}`);

// Loop through all departments using for...in.
// Print the department name (uppercase) and the manager’s name.
for (const department in company.departments) {
  console.log(`Department: ${department.toUpperCase()}`);
  console.log(`Manager: ${company.departments[department].manager}`);

  //   Inside each department, loop through all teams using a for loop.
  for (let i = 0; i < company.departments[department].teams.length; i++) {
    const team = company.departments[department].teams[i];

    // Print the team name in uppercase.
    console.log(`  Team: ${team.teamName.toUpperCase()}`);

    // For each member in a team:
    for (
      let memInfo = 0;
      memInfo < company.departments[department].teams[i].members.length;
      memInfo++
    ) {
      let memName = company.departments[department].teams[i].members[memInfo];
      // Print their name in uppercase and their role in lowercase.
      console.log(
        "Member Name:",
        memName.name.toUpperCase() + ",",
        "Role:",
        memName.role.toLowerCase()
      );

      //   Use a ternary operator to check if salary ≥ 2000 → "High Salary" else "Low Salary".
      memName.salary >= 2000
        ? console.log("High Salary")
        : console.log("Low Salary");

      // Print all the projects each member is working on (loop through the projects array).
      for (let project = 0; project < memName.projects.length; project++) {
        console.log(`   Project: ${memName.projects[project]}`);
      }
    }
  }
}
