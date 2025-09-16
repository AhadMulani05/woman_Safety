import * as SMS from "expo-sms";

// Set your emergency number here
const EMERGENCY_NUMBER = "+919689803288"; // replace with real number

export default async function sendAlert(latitude, longitude) {
  const message = `⚠️ Emergency! I am in danger. 
My location: https://maps.google.com/?q=${latitude},${longitude}`;

  const isAvailable = await SMS.isAvailableAsync();
  if (isAvailable) {
    await SMS.sendSMSAsync([EMERGENCY_NUMBER], message);
    alert("🚨 SOS Alert Sent!");
  } else {
    alert("SMS not available on this device");
  }
}
