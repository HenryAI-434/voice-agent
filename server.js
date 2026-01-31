const http = require('http');
const VoiceResponse = require('twilio').twiml.VoiceResponse;

http.createServer((req, res) => {
  const twiml = new VoiceResponse();
  twiml.say({ voice: 'alice' }, 'Hello. Henry here. I am now connected. This is the first step.');
  
  // The typo was here. Corrected to a single dash.
  res.writeHead(200, { 'Content-Type': 'text/xml' });
  res.end(twiml.toString());
}).listen(8080);

console.log('TwiML server running at http://127.0.0.1:8080/');
