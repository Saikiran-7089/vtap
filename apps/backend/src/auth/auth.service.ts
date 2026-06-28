import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.prisma.user.findUnique({
      where: { username },
    });

    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        email: user.email
      }
    };
  }

  async register(username: string, pass: string, email: string, role: any) {
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ username }, { email }] }
    });

    if (existing) {
      throw new BadRequestException('Username or email already exists');
    }

    const hashedPassword = await bcrypt.hash(pass, 10);
    return this.prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        email,
        role
      }
    });
  }

  // Seed baseline demo accounts if they do not exist
  async seedDemoUsers() {
    const demoAccounts = [
      { username: '24MIC7183', pass: 'student123', email: 'student@vitap.ac.in', role: 'STUDENT' },
      { username: 'FAC1002', pass: 'faculty123', email: 'faculty@vitap.ac.in', role: 'FACULTY' },
      { username: 'PRNT8291', pass: 'parent123', email: 'parent@vitap.ac.in', role: 'PARENT' },
      { username: 'ADM0001', pass: 'admin123', email: 'admin@vitap.ac.in', role: 'ADMIN' }
    ];

    for (const acc of demoAccounts) {
      const userExist = await this.prisma.user.findUnique({ where: { username: acc.username } });
      if (!userExist) {
        const hashed = await bcrypt.hash(acc.pass, 10);
        const user = await this.prisma.user.create({
          data: {
            username: acc.username,
            password: hashed,
            email: acc.email,
            role: acc.role as any
          }
        });

        // Seed corresponding role profiles
        if (acc.role === 'STUDENT') {
          await this.prisma.student.create({
            data: {
              registerNo: acc.username,
              firstName: 'Karthik',
              lastName: 'S.',
              branch: 'B.Tech CSE (AI & ML)',
              school: 'SCOPE',
              cgpa: 8.92,
              earnedCredits: 76,
              userId: user.id
            }
          });
        } else if (acc.role === 'FACULTY') {
          await this.prisma.faculty.create({
            data: {
              employeeId: acc.username,
              name: 'Dr. John Doe',
              designation: 'Professor & Dean',
              school: 'SCOPE',
              email: acc.email,
              cabin: 'CB-412',
              officeHours: 'Mon, Wed: 02:00 PM - 04:00 PM',
              userId: user.id
            }
          });
        } else if (acc.role === 'PARENT') {
          await this.prisma.parent.create({
            data: {
              name: 'Srinivasan S.',
              email: acc.email,
              phone: '+919876543210',
              userId: user.id
            }
          });
        }
      }
    }
  }
}
