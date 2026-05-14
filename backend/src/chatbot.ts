import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// In-memory state for MVP chatbot flow
// Map of phone_number -> current session state
const userSessions = new Map<string, any>();

/**
 * Handles the logic for incoming WhatsApp messages based on the user's flow state.
 */
export async function handleIncomingMessage(from: string, msgBody: string, phoneNumberId: string) {
  let session = userSessions.get(from) || { step: 'INIT' };
  
  let replyMsg = '';
  const msgLower = msgBody.toLowerCase().trim();

  // If user sends any greeting or prefilled string, trigger the main menu
  if (msgLower.includes('hi') || msgLower.includes('book an appointment') || msgLower.includes('hello')) {
    session = { step: 'MAIN_MENU' };
    replyMsg = `Hello 👋\nWelcome to SkinCare Clinic\n\nHow can we help you today?\n\n1. Book Appointment\n2. Upload Reports\n3. Symptom Check\n4. Follow-up Consultation`;
  } else {
    // Process based on current state
    switch (session.step) {
      case 'MAIN_MENU':
        if (msgBody === '1') {
          session.step = 'CHOOSE_DOCTOR';
          replyMsg = `Please choose your doctor\n\n1. Dr Sharma\n2. Dr Mehta\n3. Dr Patel`;
        } else if (msgBody === '2') {
          replyMsg = `Please upload your reports as PDF or Image. (Feature coming in Phase 2!)`;
          session.step = 'INIT';
        } else {
          replyMsg = `Hello 👋\nWelcome to SkinCare Clinic\n\nHow can we help you today?\n\n1. Book Appointment\n2. Upload Reports\n3. Symptom Check\n4. Follow-up Consultation`;
        }
        break;
        
      case 'CHOOSE_DOCTOR':
        const doctors = ['Dr Sharma', 'Dr Mehta', 'Dr Patel'];
        const docIndex = parseInt(msgBody) - 1;
        if (docIndex >= 0 && docIndex < doctors.length) {
          session.doctor = doctors[docIndex];
          session.step = 'CHOOSE_DATE';
          replyMsg = `Please select preferred date\n\n1. Today\n2. Tomorrow\n3. Custom Date`;
        } else {
          replyMsg = `Invalid choice.\n\nPlease choose your doctor\n1. Dr Sharma\n2. Dr Mehta\n3. Dr Patel`;
        }
        break;
        
      case 'CHOOSE_DATE':
        const dates = ['Today', 'Tomorrow', 'Custom Date'];
        const dateIndex = parseInt(msgBody) - 1;
        if (dateIndex >= 0 && dateIndex < dates.length) {
          session.date = dates[dateIndex];
          session.step = 'CHOOSE_SLOT';
          replyMsg = `Available slots:\n\n1. 6:00 PM\n2. 6:30 PM\n3. 7:00 PM`;
        } else {
          replyMsg = `Invalid choice.\n\nPlease select preferred date\n1. Today\n2. Tomorrow\n3. Custom Date`;
        }
        break;

      case 'CHOOSE_SLOT':
        const slots = ['6:00 PM', '6:30 PM', '7:00 PM'];
        const slotIndex = parseInt(msgBody) - 1;
        if (slotIndex >= 0 && slotIndex < slots.length) {
          session.time = slots[slotIndex];
          session.step = 'SHARE_DETAILS';
          replyMsg = `Please share details\n\nName:\nAge:\nReason for visit:`;
        } else {
          replyMsg = `Invalid choice.\n\nAvailable slots:\n1. 6:00 PM\n2. 6:30 PM\n3. 7:00 PM`;
        }
        break;

      case 'SHARE_DETAILS':
        session.details = msgBody;
        session.step = 'INIT';
        
        replyMsg = `Appointment Confirmed ✅\n\nDoctor:\n${session.doctor}\n\nDate:\n${session.date}\n\nTime:\n${session.time}\n\nClinic:\nSkinCare Mumbai Clinic\n\nAddress:\nDadar, Mumbai\n\nThank you.`;
        
        console.log(`\n--- DB TRIGGER ---`);
        console.log(`Creating Appointment for ${from}...`);
        
        try {
          // 1. Get or Create Patient
          const patientDetails = msgBody.split('\n');
          const name = patientDetails[0] || 'WhatsApp User';
          const age = parseInt(patientDetails[1]) || null;
          const history = patientDetails[2] || '';

          // Hardcoded clinicId for MVP
          const clinicId = 'cm3kxyz123'; // Mock ID
          const doctorId = 'doc123'; // Mock ID
          
          /* 
          // Uncomment when schema relations are satisfied in DB
          let patient = await prisma.patient.findFirst({ where: { phone: from } });
          if (!patient) {
             patient = await prisma.patient.create({
                data: { phone: from, name, age, history, clinicId }
             });
          }
          
          await prisma.appointment.create({
             data: {
                patientId: patient.id,
                doctorId: doctorId,
                datetime: new Date(), // Convert session.date/time
                status: 'SCHEDULED'
             }
          });
          */
          console.log(`Saved Patient: ${name} (${from})`);
          console.log(`Saved Appointment: ${session.doctor} @ ${session.time}`);
        } catch(e) {
          console.error("DB Error:", e);
        }
        console.log(`------------------\n`);
        break;
        
      default:
        replyMsg = `Hello 👋\nWelcome to SkinCare Clinic\n\nHow can we help you today?\n\n1. Book Appointment\n2. Upload Reports\n3. Symptom Check\n4. Follow-up Consultation`;
        session.step = 'MAIN_MENU';
        break;
    }
  }

  // Save state for this user's phone number
  userSessions.set(from, session);
  
  // MOCK: Sending message back via Meta API
  console.log(`\n================================`);
  console.log(`[WhatsApp API Outbound] Sending to ${from}:\n${replyMsg}`);
  console.log(`================================\n`);
}

  // Save state for this user's phone number
  userSessions.set(from, session);
  
  // MOCK: Sending message back via Meta API
  console.log(`\n================================`);
  console.log(`[WhatsApp API Outbound] Sending to ${from}:\n${replyMsg}`);
  console.log(`================================\n`);
  
  // The actual HTTP request to Meta API would look like:
  /*
  await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: from,
      type: "text",
      text: { body: replyMsg }
    })
  });
  */
}
