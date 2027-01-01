# MedTech Prototyping Skills (BME254L) Syllabus

## Personnel

### Instructor

Dr. Mark Palmeri (`mlp6`)

- [Teams](https://teams.microsoft.com) (fastest response time)

- [Email](mailto:mark.palmeri@duke.edu) (24-48 hour response time)

- [Office Hours](https://calendly.com/mark-palmeri)

### Teaching Assistants

- [Yasha Saxena](mailto:yasha.saxena@duke.edu)

> **TIP:**
>
> Questions that can be answered by Dr. Palmeri or a teaching assistant should be sent via Teams or email.

## Course Times & Locations

**Lecture:** Tuesday & Thursday, 11:45-13:00, Hudson Hall 139 (Panopto recorded)

**Lab:** As needed, Teer 212 (Door Code: See Canvas)

There are no formally scheduled lab sections, but you will need to use the lab equipment to perform testing of your devices. Sometimes lecture will be held in lab. Your TAs will announce times when they will hold lab hours. Lab is available whenever classes are not scheduled in the space (posted on the lab door).

> **IMPORTANT:**
>
> Please review the [lab policies](resources/bme-lab-policies.llms.md) before using the lab for the first time this semester.

> **WARNING:**
>
> No food or drink is allowed in the lab! Failure to adhere to this policy will have consequences on your course participation grade.

## Course Objectives

This course focuses on developing medical device prototyping skills that will be used in future project and design courses, with a focus on preparing our students for positions in the medtech industry. Students will work individually to complete design tasks that will be tested to quantitative specifications. Students will gain hands-on experience with device fabrication, debugging, testing and failure analysis.

Upon completion of this course, students should be able to:

- Software version control (`git`)

- Perform functional decomposition and express as a stage diagram (UML)

- Utilize ECAD (`KiCad`) for:

  - Electronic schematic capture

  - Printed circuit board (PCB) layout

- Modular breadboarding of circuits to translation to testable PCBs

- Design a battery-powered device that:

  - Accepts analog and digital user input

  - Outputs analog and digital outputs

  - Passes testable specifications to 95% CI

- Implement electronic logic on microcontroller (Arduino framework)

  - Modular / testable code development in C

  - Interupt Service Routines

  - Pulse Width Modulation

  - State Machine

- Utilize CAD (`Onshape`) for:

  - Device enclosure design with UI/UX considerations

  - Input / Output considerations

  - Size / weight constraints

  - Preparation of mechanical drawings

- 3D printing of designs

  - Assembly of discrete enclosure pieces

  - Use of mechanical fasteners

- Write technical analysis reports in Jupyter notebook

## Prerequisites

### Mandatory

- Computational Methods in Engineering (EGR103) or equivalent

- Fundamentals of Electrical and Computer Engineering (ECE110L) / Biomedical Electronics Measurements (BME290L) or equivalent

## Learning Management System

We will be using [Canvas](https://canvas.duke.edu) as the learning management system for this course. It will host the syllabus, which will have hyperlinks to all lecture content and lab assignments.

Duke’s [GitLab](https://gitlab.oit.duke.edu) server will be used for most course lab exercises, and code-related questions will be submitted to Dr. Palmeri / TAs using GitLab Issues.

## Class Schedule

This class is organized in a sequence of modules. Specific details surrounding dates for assignments associated with each module will be posted to Canvas.

This course uses a version of [Mastery Learning](https://en.wikipedia.org/wiki/Mastery_learning), where “mastery” of a given module is necessary to progress onto the subsequent module. Quizzes are used to evaluate “knowledge”; lab exercises are used to demonstrate application of skills. In this course, assignments of later modules depends on the successful completion of earlier modules.

### Learning Modules

- [MedTech Skill Overview](lectures/medtech-skills-overview-notes.llms.md)
- [Event-Drive State Machines](lectures/event-driven-state-machine-notes.llms.md)
- [Computer Aided Design (CAD) (`Onshape`)](lectures/cad-onshape-notes.llms.md)
- Lightbox Project (Kanban Board)
- ECAD (`KiCad`)
  - [Schematic Capture](lectures/eda-kicad-schematic-capture-notes.llms.md)
  - [SPICE Modeling](lectures/EDA-KiCad-SPICE-notes.llms.md)
  - [PCB Layout](lectures/EDA-KiCad-PCB-Layout-notes.llms.md)
- [Version Control (`git`)](lectures/git-fundamentals-notes.llms.md)
- Firmware Development
  - C Programming Overview
  - State Machines (`switch` / `case`)
  - Button Event ISRs
  - Analog-to-Digital Conversion (ADC)
  - Pulse Width Modulation (PWM)

## Attendance & Participation

Class participation in both lecture and lab time is strongly encouraged. Lecture will be used to provide skill overview and live demonstrations, many of which will kickstart your efforts for your project. Lab time will provide you access to equipment and the TAs for assistance.

Students are responsible for obtaining missed lecture content from other students in the class. All lecture slides/presented content will be made availabe online (Canvas/Gitlab), and lectures will be recorded via Panopto and posted to Canvas.

## Assignments & Grading

### Grading

There will be quizzes / completion surveys, and lab exercises associated with some of the learning modules (40%), all of which will be submitted through Canvas.

The course project will have regular milestones throughout the semester, culminating in a final functional device that you will present and an associated technical report testing device function (50%).

Class participation (10%) will be evaluated based on your engagement in the lecture/lab setting, demonstrating good lab practices and submitting assignments on time (or within a late extension) for feedback.

All assignment grades will be posted to Canvas throughout the semester to track your performance.

| Grade Category        | Relative Percentage |
|:----------------------|:--------------------|
| Quizzes / Lab Modules | 40%                 |
| Project               | 50%                 |
| Participation         | 10%                 |

Grade Distribution {.caption-top .table}

### Course Grade

This course is not “curved” (i.e., a distribution of grades will not be enforced), and a traditional grading scheme will be used (e.g., 90-93 = A-, 94-97 = A, 97-100 = A+). Participation throughout the semester will influence rounding up/down for fractional grades.

Failing the course can happen with a cummulative score \< 60 (D-) or not completing all of the assignments.

### Regrades

Any regrading requests need to be made **within one week of grades for a given assignment being released**. You must make the request via Canvas and provide a description of why you feel a regrade is appropriate. Requesting a regrade could lead to additional loss of credit when an assignment is re-evaluated.

Some assignments will have an opportunity to be resubmitted based on grading feedback at the discretion of Dr. Palmeri.

### Late Policy / SDAO Accommodations

Each student has three late extensions to use during the semester:

1.  One assignment submitted up to **1 calendar day** late
2.  One assignment submitted up to **2 calendar days** late
3.  One assignment submitted up to **3 calendar days** late

There is no penalty for using these extensions. They are intended for illness, travel, and times when a high workload from other classes prevents you from submitting an assignment on time.

You do not need to request an extension. When an assignment is submitted late, the shortest remaining extension that covers the delay will be applied automatically. Extensions cannot be combined on a single assignment.

Some assignments cannot be submitted late, even with an extension. These are noted in the assignment or listed in this syllabus.

If you will miss an extended period of time due to illness, a family emergency, or a similar event, you must discuss accommodations with Dr. Palmeri **before the original due dates** of any affected assignments, or as soon as possible if an emergency makes advance notice impossible. Otherwise, late submissions not covered by one of the three extensions will not be considered.

SDAO accommodations will be applied to timed, in-class assignments (e.g., exams).

## Duke Community Standard

All students are expected to adhere to all principles of the [Duke Community Standard](https://trinity.duke.edu/undergraduate/academic-policies/community-standard-student-conduct). Violations of the Duke Community Standard will be referred immediately to the Office of Student Conduct. Please do not hesitate to talk with Dr. Palmeri about any situations involving academic honor, especially if it is ambiguous what should be done.

## FAQ

### Can I collaborate with other students?

Engineering is inherently a collaborative field, and in this class, you are encouraged to work collaboratively on your projects. That being said, all of the work that you submit must be generated by you and reflect your understanding of the material.

> **NOTE:**
>
> All resources used in your projects that were developed by another person or company must be properly acknowledged using comments in your code / reports.

### Can I use AI?

Yes, but only as a learning aid and to help draft **small snippets of code**. The design, logic, analysis, and writing that you submit must be your own.

These rules apply to all AI tools (e.g., ChatGPT, GitHub Copilot, Codex, Claude Code). What matters is how you use a tool, not which one you use.

**You may use AI to:**

- Explain a concept, datasheet, documentation, existing code, or error message
- Look up syntax or draft a few lines of code that you then adapt and test
- Help find a bug in code that you wrote
- Check the spelling and grammar of text that you wrote

**You may not use AI to:**

- Write complete functions, programs, or lab solutions
- Design the overall logic or structure of your code (e.g., state machines)
- Solve assigned circuit analysis or circuit design problems
- Write any descriptive text that you submit (e.g., report sections, figure captions, `README` files, presentation text)
- Create or alter data, measurements, or test results
- Complete in-person assessments (e.g., exams, lab practicals, code reviews)

| Okay | Not okay |
|:---|:---|
| “What is the syntax for a `switch` statement in C?” | “Write a state machine that meets these lab requirements.” |
| “Show me how to label the axes of a Matplotlib plot.” | “Write a script that does all of the analysis for this lab.” |
| “What does this compiler error mean?” | Having an AI agent edit your project until it builds and passes its tests |
| “Explain how a voltage divider works.” | “Solve for the output voltage of this homework circuit.” |
| “Are there any grammar errors in this paragraph that I wrote?” | “Write the discussion section for these results.” |

Examples of AI use {.caption-top .table}

You do not need to disclose permitted uses of AI. You are responsible for verifying everything that you submit, and you must be able to explain it without AI assistance. Dr. Palmeri may ask you to do so for any assignment.

> **IMPORTANT:**
>
> Misuse of AI will result in the **loss of all credit for the assignment**.

If you are not sure if a use of AI is allowed, ask **before** you submit the assignment.

[MedTech Prototyping Skills](https://github.com/mlp6/MedTech-Prototyping-Skills/) by [Mark L. Palmeri](https://bme.duke.edu/faculty/mark-palmeri) is licensed under [CC BY-SA 4.0![](https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1)![](https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1)![](https://mirrors.creativecommons.org/presskit/icons/sa.svg?ref=chooser-v1)](http://creativecommons.org/licenses/by-sa/4.0/?ref=chooser-v1)
