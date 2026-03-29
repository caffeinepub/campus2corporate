import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StudentProfile {
    streak: bigint;
    branch: string;
    domain: string;
    targetCompany: string;
    lastActive: Time;
    points: bigint;
}
export type Time = bigint;
export interface Session {
    title: string;
    sessionType: string;
    venue: string;
    googleMeetLink: string;
    date: string;
    time: string;
    description: string;
    posterUrl: string;
}
export interface StaffTip {
    tip: string;
    staffName: string;
    companyId: bigint;
}
export interface FullStudentProfileView {
    streak: bigint;
    branch: string;
    domain: string;
    skillsCompleted: SkillsView;
    targetCompany: string;
    lastActive: Time;
    points: bigint;
}
export interface StudentProfileView {
    streak: bigint;
    branch: string;
    domain: string;
    skillsCompleted: Array<bigint>;
    targetCompany: string;
    lastActive: Time;
    points: bigint;
}
export type SkillsView = Array<bigint>;
export interface Opportunity {
    title: string;
    applyLink: string;
    date: string;
    description: string;
    eligibility: string;
    posterUrl: string;
    opportunityType: string;
}
export interface backendInterface {
    addOpportunity(title: string, opportunityType: string, date: string, eligibility: string, description: string, applyLink: string, posterUrl: string): Promise<void>;
    addSession(title: string, sessionType: string, date: string, time: string, venue: string, description: string, googleMeetLink: string, posterUrl: string): Promise<void>;
    addStaffTip(companyId: bigint, tip: string, staffName: string): Promise<void>;
    getAllOpportunities(): Promise<Array<Opportunity>>;
    getAllSessions(): Promise<Array<Session>>;
    getAllTips(): Promise<Array<StaffTip>>;
    getFullStudentProfileWithSkills(studentId: Principal): Promise<FullStudentProfileView>;
    getLeaderboard(): Promise<Array<StudentProfile>>;
    getProfile(studentId: Principal): Promise<StudentProfile>;
    getSkillsCompleted(studentId: Principal): Promise<SkillsView>;
    getStudentProfilesWithSkills(): Promise<Array<StudentProfileView>>;
    registerStudent(branch: string, domain: string, targetCompany: string): Promise<void>;
    updateSkills(skillId: bigint): Promise<void>;
}
