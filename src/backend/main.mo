import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  public type StudentProfile = {
    branch : Text;
    domain : Text;
    targetCompany : Text;
    points : Nat;
    streak : Nat;
    lastActive : Time.Time;
  };

  public type StudentProfileView = {
    branch : Text;
    domain : Text;
    targetCompany : Text;
    points : Nat;
    streak : Nat;
    lastActive : Time.Time;
    skillsCompleted : [Nat];
  };

  module StudentProfile {
    public func compare(a : StudentProfile, b : StudentProfile) : Order.Order {
      switch (Nat.compare(b.points, a.points)) {
        case (#equal) { Text.compare(a.branch, b.branch) };
        case (order) { order };
      };
    };
  };

  public type StaffTip = {
    companyId : Nat;
    tip : Text;
    staffName : Text;
  };

  public type Session = {
    title : Text;
    sessionType : Text;
    date : Text;
    time : Text;
    venue : Text;
    description : Text;
    googleMeetLink : Text;
    posterUrl : Text;
  };

  public type Opportunity = {
    title : Text;
    opportunityType : Text;
    date : Text;
    eligibility : Text;
    description : Text;
    applyLink : Text;
    posterUrl : Text;
  };

  public type SkillsView = [Nat];

  public type FullStudentProfileView = {
    branch : Text;
    domain : Text;
    targetCompany : Text;
    points : Nat;
    streak : Nat;
    lastActive : Time.Time;
    skillsCompleted : SkillsView;
  };

  let students = Map.empty<Principal, StudentProfile>();
  let staffTips = Map.empty<Nat, StaffTip>();
  let sessions = Map.empty<Nat, Session>();
  let opportunities = Map.empty<Nat, Opportunity>();

  let skillsCompletedMap = Map.empty<Principal, List.List<Nat>>();

  var eventCounter = 0;
  var tipCounter = 0;
  var opportunityCounter = 0;

  public shared ({ caller }) func registerStudent(branch : Text, domain : Text, targetCompany : Text) : async () {
    let student = {
      branch;
      domain;
      targetCompany;
      points = 0;
      streak = 0;
      lastActive = Time.now();
    };
    students.add(caller, student);
    skillsCompletedMap.add(caller, List.empty<Nat>());
  };

  public shared ({ caller }) func updateSkills(skillId : Nat) : async () {
    switch (skillsCompletedMap.get(caller)) {
      case (null) { Runtime.trap("Student not registered") };
      case (?skills) {
        skills.add(skillId);
      };
    };
    switch (students.get(caller)) {
      case (null) { Runtime.trap("Student not registered") };
      case (?student) {
        let updatedStudent = {
          student with
          points = student.points + 10;
          streak = student.streak + 1;
          lastActive = Time.now();
        };
        students.add(caller, updatedStudent);
      };
    };
  };

  func buildStudentProfileView(student : StudentProfile, skills : List.List<Nat>) : StudentProfileView {
    {
      branch = student.branch;
      domain = student.domain;
      targetCompany = student.targetCompany;
      points = student.points;
      streak = student.streak;
      lastActive = student.lastActive;
      skillsCompleted = skills.toArray();
    };
  };

  func toStudentProfileViewList(p : Principal) : StudentProfileView {
    let student = students.get(p);
    let skills = skillsCompletedMap.get(p);
    switch (student, skills) {
      case (null, _) { Runtime.trap("Student not found") };
      case (_, null) { Runtime.trap("Skills not found") };
      case (?student, ?skills) { buildStudentProfileView(student, skills) };
    };
  };

  public shared ({ caller }) func addStaffTip(companyId : Nat, tip : Text, staffName : Text) : async () {
    tipCounter += 1;
    let tipEntry = { companyId; tip; staffName };
    staffTips.add(tipCounter, tipEntry);
  };

  public shared ({ caller }) func addSession(title : Text, sessionType : Text, date : Text, time : Text, venue : Text, description : Text, googleMeetLink : Text, posterUrl : Text) : async () {
    eventCounter += 1;
    let session = {
      title;
      sessionType;
      date;
      time;
      venue;
      description;
      googleMeetLink;
      posterUrl;
    };
    sessions.add(eventCounter, session);
  };

  public shared ({ caller }) func addOpportunity(title : Text, opportunityType : Text, date : Text, eligibility : Text, description : Text, applyLink : Text, posterUrl : Text) : async () {
    opportunityCounter += 1;
    let opportunity = {
      title;
      opportunityType;
      date;
      eligibility;
      description;
      applyLink;
      posterUrl;
    };
    opportunities.add(opportunityCounter, opportunity);
  };

  public query ({ caller }) func getLeaderboard() : async [StudentProfile] {
    students.values().toArray().sort().sliceToArray(0, Nat.min(10, students.size()));
  };

  public query ({ caller }) func getStudentProfilesWithSkills() : async [StudentProfileView] {
    students.keys().toArray().map(toStudentProfileViewList);
  };

  public query ({ caller }) func getSkillsCompleted(studentId : Principal) : async SkillsView {
    switch (skillsCompletedMap.get(studentId)) {
      case (null) { Runtime.trap("Skills not found") };
      case (?skills) { skills.toArray() };
    };
  };

  public query ({ caller }) func getAllTips() : async [StaffTip] {
    staffTips.values().toArray();
  };

  public query ({ caller }) func getAllSessions() : async [Session] {
    sessions.values().toArray();
  };

  public query ({ caller }) func getProfile(studentId : Principal) : async StudentProfile {
    switch (students.get(studentId)) {
      case (null) { Runtime.trap("Student not found") };
      case (?student) { student };
    };
  };

  public query ({ caller }) func getFullStudentProfileWithSkills(studentId : Principal) : async FullStudentProfileView {
    switch (students.get(studentId), skillsCompletedMap.get(studentId)) {
      case (null, _) { Runtime.trap("Student not found") };
      case (_, null) { Runtime.trap("Skills not found") };
      case (?student, ?skills) {
        {
          student with
          skillsCompleted = skills.toArray();
        };
      };
    };
  };

  public query ({ caller }) func getAllOpportunities() : async [Opportunity] {
    opportunities.values().toArray();
  };
};
