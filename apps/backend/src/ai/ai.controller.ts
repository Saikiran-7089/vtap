import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {

  @Post('predict-attendance')
  predictAttendance(@Body() body: { attended: number; total: number; simulateCount: number; action: 'attend' | 'miss' }) {
    const { attended, total, simulateCount, action } = body;
    const additional = Number(simulateCount) || 0;
    
    let newAttended = Number(attended);
    const newTotal = Number(total) + additional;
    
    if (action === 'attend') {
      newAttended += additional;
    }
    
    const percentage = newTotal > 0 ? Number(((newAttended / newTotal) * 100).toFixed(2)) : 0;
    const isSafe = percentage >= 75;
    
    return {
      projectedAttended: newAttended,
      projectedTotal: newTotal,
      percentage,
      status: isSafe ? 'Safe' : 'Warning (Below 75%)',
      recommendation: isSafe 
        ? 'Your attendance is projected to remain safe. Keep maintaining this rate!' 
        : `Warning: You are projected to fall below the 75% threshold. You must attend the next ${Math.ceil((0.75 * newTotal - newAttended) / 0.25)} classes to restore eligibility.`
    };
  }

  @Post('predict-cgpa')
  predictCgpa(@Body() body: { currentCgpa: number; earnedCredits: number; termCourses: { credits: number; targetGrade: string }[] }) {
    const { currentCgpa, earnedCredits, termCourses } = body;
    
    const gradePoints: Record<string, number> = {
      'S': 10, 'A': 9, 'B': 8, 'C': 7, 'D': 6, 'E': 5, 'F': 0
    };

    let totalPoints = Number(currentCgpa) * Number(earnedCredits);
    let totalCredits = Number(earnedCredits);

    for (const course of termCourses) {
      const gp = gradePoints[course.targetGrade.toUpperCase()] ?? 0;
      totalPoints += gp * Number(course.credits);
      totalCredits += Number(course.credits);
    }

    const projectedCgpa = totalCredits > 0 ? Number((totalPoints / totalCredits).toFixed(2)) : 0;
    
    return {
      projectedCgpa,
      totalCredits,
      difference: Number((projectedCgpa - currentCgpa).toFixed(2)),
      status: projectedCgpa >= 8.5 ? 'Excellent (Eligible for honors)' : projectedCgpa >= 6.0 ? 'Good Standing' : 'Academic Probation Warning'
    };
  }

  @Post('generate-leave-app')
  generateLeaveApp(@Body() body: { studentName: string; regNo: string; leaveType: string; startDate: string; endDate: string; reason: string }) {
    const { studentName, regNo, leaveType, startDate, endDate, reason } = body;
    
    const text = `Subject: Application for ${leaveType} - Reg No: ${regNo}

Respected Sir/Madam,

I am writing to formally request a ${leaveType.toLowerCase()} from ${startDate} to ${endDate}. 

Reason for Leave:
${reason}

I assure you that I will coordinate with my classmates and professors to make up for any missed lectures, lab sessions, and digital assignments immediately upon my return. I request you to kindly approve my leave request and update the student portal logs accordingly.

Thanking you.

Sincerely,
${studentName}
Register No: ${regNo}
VIT-AP University`;

    return {
      draft: text,
      status: 'Generated'
    };
  }

  @Post('chatbot')
  chatbot(@Body() body: { message: string; context?: string }) {
    const msg = body.message.toLowerCase();
    let reply = "I am the VTOP AI Assistant. I can help you with timetables, attendance regulations, fee dues, or placement eligibilities.";

    if (msg.includes('attendance') || msg.includes('class')) {
      reply = "VIT-AP regulations require a minimum of 75% attendance. You can use the Attendance Predictor module on your dashboard to simulate future scenarios.";
    } else if (msg.includes('placement') || msg.includes('pat') || msg.includes('jobs')) {
      reply = "Placement registration (PAT) requires a CGPA >= 6.00 and 0 active backlogs. You can check active recruiters in the PAT Services module.";
    } else if (msg.includes('cgpa') || msg.includes('gpa') || msg.includes('credits')) {
      reply = "To calculate your GPA, multiply each course grade point by its credits, sum them up, and divide by the total registered credits. Try the CGPA Predictor tool for automated calculations.";
    } else if (msg.includes('hostel') || msg.includes('room')) {
      reply = "Hostel room bookings and leave requests can be completed under the 'Hostels' menu. Be sure to submit leave requests 24 hours prior to travel.";
    } else if (msg.includes('hello') || msg.includes('hi')) {
      reply = "Hello! Welcome to VTOP Portal AI assistant. How can I help you today?";
    }

    return {
      reply,
      timestamp: new Date()
    };
  }
}
