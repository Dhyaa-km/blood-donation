import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Available roles: 'guest' (acts as donor registration/request page explorer), 'donor', 'hospital', 'bloodBank'
  const [currentRole, setCurrentRole] = useState('guest');
  
  // Current registered donor profile (null initially, filled on registration)
  const [donorProfile, setDonorProfile] = useState({
    name: "Ahmed Ali",
    bloodType: "O-",
    location: "Rabat, Morocco",
    email: "ahmed.ali@example.com",
    phone: "+212 612 345678",
    weight: 72,
    age: 28,
    lastDonationDate: "2026-02-10", // 4 months ago (eligible now!)
    eligibility: {
      eligible: true,
      nextEligibleDate: "Eligible Now"
    },
    history: [
      { id: 1, date: "2026-02-10", type: "Whole Blood", volume: "450 ml", center: "Central Blood Bank Rabat", certificateId: "CERT-9821" },
      { id: 2, date: "2025-10-15", type: "Whole Blood", volume: "450 ml", center: "Rabat Hospital Clinic", certificateId: "CERT-7732" },
      { id: 3, date: "2025-06-05", type: "Platelets", volume: "250 ml", center: "Central Blood Bank Rabat", certificateId: "CERT-4190" }
    ],
    badges: ["First Drop", "Life Saver"]
  });

  // Emergency requests list
  const [requests, setRequests] = useState([
    {
      id: "REQ-101",
      patientName: "Fatima Zahra",
      hospitalName: "Central University Hospital",
      location: "Rabat, Sector 4",
      bloodType: "O-",
      urgency: "Immediate (Critical)",
      urgencyKey: "urgImmediate",
      contactPhone: "+212 699 887766",
      status: "Searching Donors...",
      date: "2026-06-12",
      notes: "Patient in emergency room. Surgery scheduled."
    },
    {
      id: "REQ-102",
      patientName: "Jean Dupont",
      hospitalName: "Saint Mary Clinic",
      location: "Casablanca, Center",
      bloodType: "A-",
      urgency: "Within 24 Hours",
      urgencyKey: "urg24h",
      contactPhone: "+212 611 223344",
      status: "Searching Donors...",
      date: "2026-06-12",
      notes: "Needs 2 bags for scheduled transfusion."
    },
    {
      id: "REQ-103",
      patientName: "Youssef Mansour",
      hospitalName: "Marrakech City Clinic",
      location: "Marrakech, Medina",
      bloodType: "B+",
      urgency: "Scheduled / Post-Operative",
      urgencyKey: "urgScheduled",
      contactPhone: "+212 655 443322",
      status: "Fulfilled",
      date: "2026-06-11",
      notes: "Post-surgery recovery."
    }
  ]);

  // Responses from matched donors for the active request REQ-101
  const [matchedDonors, setMatchedDonors] = useState([
    { id: "M-1", name: "Khalid Benslimane", bloodType: "O-", distance: 2.4, phone: "+212 600 112233", status: "Accepted & En Route", statusKey: "responseAccepted" },
    { id: "M-2", name: "Sarah Martin", bloodType: "O-", distance: 4.8, phone: "+212 600 445566", status: "Arrived / Donating", statusKey: "responseArrived" },
    { id: "M-3", name: "Yassine Naji", bloodType: "O-", distance: 7.2, phone: "+212 600 778899", status: "Accepted & En Route", statusKey: "responseAccepted" }
  ]);

  // Appointments list
  const [appointments, setAppointments] = useState([
    { id: "APT-501", date: "2026-06-15", time: "10:30 AM", center: "Central Blood Bank Rabat", status: "Confirmed" }
  ]);

  // Inventory level
  const [inventory, setInventory] = useState([
    { bloodType: "O-", level: 12, status: "Critical Shortage", statusKey: "critical", color: "bg-red-600" },
    { bloodType: "O+", level: 48, status: "Adequate", statusKey: "adequate", color: "bg-amber-500" },
    { bloodType: "A-", level: 18, status: "Critical Shortage", statusKey: "critical", color: "bg-red-600" },
    { bloodType: "A+", level: 65, status: "Optimal", statusKey: "optimal", color: "bg-emerald-500" },
    { bloodType: "B-", level: 25, status: "Adequate", statusKey: "adequate", color: "bg-amber-500" },
    { bloodType: "B+", level: 55, status: "Optimal", statusKey: "optimal", color: "bg-emerald-500" },
    { bloodType: "AB-", level: 32, status: "Adequate", statusKey: "adequate", color: "bg-amber-500" },
    { bloodType: "AB+", level: 80, status: "Optimal", statusKey: "optimal", color: "bg-emerald-500" }
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: "N-1", type: "urgent", bloodType: "O-", hospital: "Central University Hospital", date: "Just now", read: false },
    { id: "N-2", type: "urgent", bloodType: "A-", hospital: "Saint Mary Clinic", date: "1 hour ago", read: false },
    { id: "N-3", type: "booking", date: "2026-06-15", time: "10:30 AM", read: true }
  ]);

  // Form Submissions Actions (Simulating API calls)
  const registerDonor = (formData) => {
    // Calculate eligibility (simulate check)
    const age = parseInt(formData.age);
    const weight = parseInt(formData.weight);
    const isEligible = age >= 18 && age <= 65 && weight >= 50 &&
                      formData.qTattoos === "no" && formData.qSurgery === "no" && formData.qFeelWell === "yes";

    const nextDate = isEligible ? "Eligible Now" : new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const newProfile = {
      name: formData.fullName,
      bloodType: formData.bloodType,
      location: formData.location,
      email: formData.email,
      phone: formData.phone,
      weight: weight,
      age: age,
      lastDonationDate: formData.lastDonation || "Never",
      eligibility: {
        eligible: isEligible,
        nextEligibleDate: nextDate
      },
      history: formData.lastDonation ? [
        { id: Date.now(), date: formData.lastDonation, type: "Whole Blood", volume: "450 ml", center: "Local Health Center", certificateId: "CERT-" + Math.floor(1000 + Math.random() * 9000) }
      ] : [],
      badges: ["First Drop"]
    };

    setDonorProfile(newProfile);
    setCurrentRole('donor'); // Log in as donor
    
    // Add welcome notification
    addNotification({
      id: "N-REG-" + Date.now(),
      type: "system",
      message: `Welcome, ${formData.fullName}! Your donor profile is set up.`,
      date: "Just now",
      read: false
    });
  };

  const createEmergencyRequest = (requestData) => {
    const newRequest = {
      id: "REQ-" + Math.floor(100 + Math.random() * 900),
      patientName: requestData.patientName || "Anonymous",
      hospitalName: requestData.hospitalName,
      location: requestData.location,
      bloodType: requestData.bloodType,
      urgency: requestData.urgency === "immediate" ? "Immediate (Critical)" : requestData.urgency === "24h" ? "Within 24 Hours" : "Scheduled",
      urgencyKey: requestData.urgency === "immediate" ? "urgImmediate" : requestData.urgency === "24h" ? "urg24h" : "urgScheduled",
      contactPhone: requestData.contactPhone,
      status: "Searching Donors...",
      date: new Date().toISOString().split('T')[0],
      notes: requestData.notes
    };

    setRequests(prev => [newRequest, ...prev]);
    
    // Trigger compatibility alerts for other roles
    addNotification({
      id: "N-REQ-" + Date.now(),
      type: "urgent",
      bloodType: requestData.bloodType,
      hospital: requestData.hospitalName,
      date: "Just now",
      read: false
    });

    // Simulate match additions for hospital dashboard
    if (requestData.bloodType === "O-") {
      setMatchedDonors([
        { id: "M-NEW-1", name: "Zaid Amrani", bloodType: "O-", distance: 1.5, phone: "+212 600 998877", status: "Accepted & En Route", statusKey: "responseAccepted" },
        ...matchedDonors
      ]);
    }
  };

  const fulfillRequest = (requestId) => {
    setRequests(prev =>
      prev.map(r => r.id === requestId ? { ...r, status: "Fulfilled" } : r)
    );
  };

  const bookAppointment = (appointmentData) => {
    const newApt = {
      id: "APT-" + Math.floor(500 + Math.random() * 500),
      date: appointmentData.date,
      time: appointmentData.time,
      center: appointmentData.center,
      status: "Confirmed"
    };

    setAppointments(prev => [newApt, ...prev]);

    // Update donor history if slot is in the past (mocking simulation)
    // Add notification
    addNotification({
      id: "N-APT-" + Date.now(),
      type: "booking",
      date: appointmentData.date,
      time: appointmentData.time,
      read: false
    });
  };

  const addNotification = (notif) => {
    setNotifications(prev => [notif, ...prev]);
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const dispatchAlerts = () => {
    // Simulates SMS/Push dispatch to all compatible donors
    addNotification({
      id: "N-DISP-" + Date.now(),
      type: "system",
      message: "Emergency broadcast sent to 14 compatible donors in range.",
      date: "Just now",
      read: false
    });
  };

  return (
    <AppContext.Provider value={{
      currentRole,
      setCurrentRole,
      donorProfile,
      requests,
      matchedDonors,
      appointments,
      inventory,
      setInventory,
      notifications,
      registerDonor,
      createEmergencyRequest,
      fulfillRequest,
      bookAppointment,
      markAllNotificationsAsRead,
      dispatchAlerts
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
