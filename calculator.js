// Twilio vs Self-Hosted WhatsApp API Cost Calculator
// Run this script to see your infrastructure leaks.

const monthlyMessages = 50000;
const twilioCostPerMessage = 0.015; // Average Twilio SMS cost (USD)

const calculateLeak = () => {
    const twilioMonthly = monthlyMessages * twilioCostPerMessage;
    const twilioAnnual = twilioMonthly * 12;

    const selfHostedMonthly = 5.00; // Cost of a basic DigitalOcean Droplet
    const selfHostedAnnual = selfHostedMonthly * 12;

    console.log(`--- INFRASTRUCTURE AUDIT ---`);
    console.log(`Sending ${monthlyMessages.toLocaleString()} messages/month:`);
    console.log(`Twilio Annual Cost: $${twilioAnnual.toLocaleString()}`);
    console.log(`Self-Hosted Annual Cost: $${selfHostedAnnual.toLocaleString()}`);
    console.log(`Annual Capital Leak: $${(twilioAnnual - selfHostedAnnual).toLocaleString()}`);
    console.log(`----------------------------`);
    console.log(`Stop paying gateway taxes. Get the bypass architecture in the README.`);
};

calculateLeak();
