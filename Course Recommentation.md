# Course Recommendation System

## Project Title

**Course Recommendation System**

## Problem Statement

Students often face difficulties in selecting the right courses that match their interests, skills, and career goals. Traditional course selection methods lack personalization and may lead to poor academic and career decisions. This project aims to provide intelligent course recommendations based on user preferences and educational background.

## Project Objectives

* Analyze student interests and skills.
* Provide personalized course recommendations.
* Help students make informed academic decisions.
* Improve course selection efficiency.
* Enhance user experience through an interactive interface.

## Project Description

The Course Recommendation System is a web-based application that helps students identify suitable courses according to their interests, skills, and career aspirations. The system collects user information, analyzes preferences, and generates recommendations using predefined rules or recommendation algorithms.

## Front-End Technologies

* HTML
* CSS
* JavaScript
* Bootstrap

## Back-End Technologies

* Python
* Flask / Django
* MySQL

## Model List

### 1. User Model

Stores student information such as name, interests, skills, and academic details.

### 2. Course Model

Stores course information including course name, category, duration, and description.

### 3. Recommendation Model

Processes user preferences and generates suitable course recommendations.

### 4. Feedback Model

Stores user feedback regarding recommended courses.

### 5. Admin Model

Manages users, courses, and system configurations.

## Table List

### Students Table

| Field Name | Description       |
| ---------- | ----------------- |
| student_id | Unique Student ID |
| name       | Student Name      |
| email      | Email Address     |
| interests  | Student Interests |
| skills     | Student Skills    |

### Courses Table

| Field Name  | Description        |
| ----------- | ------------------ |
| course_id   | Unique Course ID   |
| course_name | Course Name        |
| category    | Course Category    |
| duration    | Course Duration    |
| description | Course Description |

### Recommendations Table

| Field Name          | Description            |
| ------------------- | ---------------------- |
| recommendation_id   | Recommendation ID      |
| student_id          | Student ID             |
| course_id           | Recommended Course ID  |
| recommendation_date | Date of Recommendation |

### Feedback Table

| Field Name  | Description   |
| ----------- | ------------- |
| feedback_id | Feedback ID   |
| student_id  | Student ID    |
| comments    | User Feedback |
| rating      | Rating        |

### Admin Table

| Field Name | Description    |
| ---------- | -------------- |
| admin_id   | Admin ID       |
| username   | Admin Username |
| password   | Admin Password |

## Expected Output

* Personalized course recommendations.
* Improved student decision-making.
* Better alignment between student interests and selected courses.

## Conclusion

The Course Recommendation System assists students in choosing appropriate courses by analyzing their interests and skills. It simplifies the course selection process and supports better academic and career planning.
