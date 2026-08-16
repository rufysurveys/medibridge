import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  PhoneOff, 
  MessageSquare, 
  FileText, 
  Pill, 
  ShieldCheck, 
  Send, 
  Clock, 
  Bot,
  AlertTriangle,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

// Knowledge engine for AI Doctor interactive responses
function generateAiDoctorResponse(userQuery) {
  const query = userQuery.toLowerCase();

  if (query.includes('headache') || query.includes('migraine')) {
    return {
      text: "Headaches can be caused by tension, dehydration, stress, or migraines. I recommend resting in a quiet dim room, drinking plenty of water, and taking Paracetamol (500mg) or Ibuprofen (400mg). If accompanied by stiff neck or high fever, please seek immediate human doctor triage.",
      meds: ["Paracetamol 500mg", "Ibuprofen 400mg"],
      advice: "Rest in dark room, hydrate with 500ml water, avoid screen glare."
    };
  } else if (query.includes('fever') || query.includes('temperature') || query.includes('hot')) {
    return {
      text: "Fever indicates your immune system is responding to infection. Keep cool with light clothing, stay hydrated with fluids and electrolytes, and use antipyretics like Paracetamol. If fever exceeds 39°C (102.2°F) or lasts over 3 days, consult a physician immediately.",
      meds: ["Paracetamol 500mg", "Vitamin C 1000mg"],
      advice: "Apply lukewarm compresses, monitor temperature every 4 hours."
    };
  } else if (query.includes('cough') || query.includes('sore throat') || query.includes('flu')) {
    return {
      text: "Upper respiratory viral infections commonly present with cough and sore throat. Warm salt water gargles, honey lemon tea, and antihistamines like Cetirizine provide relief. Monitor for any shortness of breath.",
      meds: ["Cetirizine 10mg", "Vitamin C + Zinc"],
      advice: "Gargle warm salt water 3x daily, stay hydrated, use throat lozenges."
    };
  } else if (query.includes('stomach') || query.includes('diarrhea') || query.includes('nausea') || query.includes('vomit') || query.includes('belly')) {
    return {
      text: "Gastrointestinal distress requires fluid rehydration. Drink Oral Rehydration Salts (ORS) in small sips. Stick to bland foods like bananas, rice, and toast. Avoid dairy, spicy, or fried foods.",
      meds: ["Oral Rehydration Salts (ORS)", "Paracetamol 500mg"],
      advice: "Sip ORS solution every 15 minutes, rest stomach for 2 hours before solid food."
    };
  } else if (query.includes('skin') || query.includes('rash') || query.includes('itch')) {
    return {
      text: "Skin rashes can stem from contact allergies or eczema. Avoid scratching to prevent infection. Apply cool aloe vera or hydrocortisone cream and consider non-drowsy antihistamines.",
      meds: ["Cetirizine 10mg", "Hydrocortisone Cream"],
      advice: "Apply cool compress, avoid harsh soaps, do not scratch."
    };
  } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
    return {
      text: "Hello! I am Dr. MediBridge AI. I am listening to your voice. How can I assist you with your health today?",
      meds: ["General Care Routine"],
      advice: "Tell me your symptoms or ask any health question."
    };
  } else {
    return {
      text: `Thank you for sharing your symptoms regarding "${userQuery}". I have recorded this in your clinical chart. Please maintain good hydration, adequate rest, and monitor your vitals. For detailed diagnostic workup, a human doctor consultation is recommended.`,
      meds: ["Paracetamol 500mg", "Multivitamin Complex"],
      advice: "Stay hydrated, rest, and follow up with a certified physician."
    };
  }
}

export default function VideoCallModal() {
  const { activeConsultation, endVideoRoom, issuePrescription } = useApp();
  
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isVoiceAudioEnabled, setIsVoiceAudioEnabled] = useState(true);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const [transcriptPreview, setTranscriptPreview] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  
  const [chatMessages, setChatMessages] = useState([
    { 
      sender: 'AI Doctor', 
      text: "Hello! I am Dr. MediBridge AI. Speak aloud into your microphone or type your question below.", 
      time: 'Now' 
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  
  const [clinicalNotes, setClinicalNotes] = useState(
    'AI Consultation Session Initialized.\nPatient Vitals: Stable.\nTriage Assessment: Non-emergency virtual guidance.'
  );

  // Digital Rx Form State
  const [rxForm, setRxForm] = useState({
    medicationName: 'Paracetamol Extra 500mg',
    dosage: '1 tablet 3 times daily after food',
    duration: '5 Days',
    diagnosis: 'AI Virtual Triage Consultation'
  });
  const [rxIssuedSuccess, setRxIssuedSuccess] = useState(false);

  // Call Duration Timer
  const [callSeconds, setCallSeconds] = useState(0);

  // Canvas & Speech Recognition Refs
  const canvasRef = useRef(null);
  const localVideoRef = useRef(null);
  const recognitionRef = useRef(null);

  // Setup Web Speech API Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListeningSpeech(true);
        setTranscriptPreview('Listening to your voice...');
      };

      recognition.onresult = (event) => {
        const currentText = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        setTranscriptPreview(currentText);
        setChatInput(currentText);
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
        setIsListeningSpeech(false);
      };

      recognition.onend = () => {
        setIsListeningSpeech(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    if (!activeConsultation) return;

    const timer = setInterval(() => {
      setCallSeconds(prev => prev + 1);
    }, 1000);

    // Welcome Greeting Speech
    speakAiText("Hello! I am Dr. MediBridge AI. Speak into your microphone or type your question.");

    // Local camera preview stream
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.log("Local camera stream preview fallback", err));
    }

    return () => {
      clearInterval(timer);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [activeConsultation]);

  // Voice recognition toggle
  const toggleVoiceListening = () => {
    if (!recognitionRef.current) {
      alert("Web Speech API is not supported in this browser. Please type your message in the chat box.");
      return;
    }

    if (isListeningSpeech) {
      recognitionRef.current.stop();
      setIsListeningSpeech(false);
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn("Speech start exception", e);
      }
    }
  };

  // AI Voice Synthesis Speech
  const speakAiText = (text) => {
    if (!isVoiceAudioEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.05;
      utterance.onstart = () => setIsAiSpeaking(true);
      utterance.onend = () => setIsAiSpeaking(false);
      utterance.onerror = () => setIsAiSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis unavailable", e);
    }
  };

  // Interactive Canvas Avatar Render
  useEffect(() => {
    if (!canvasRef.current || !isVideoOn) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let frame = 0;

    const render = () => {
      frame += 0.04;
      
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - 15;

      // Pulse rings
      const pulseSize = isAiSpeaking ? Math.sin(frame * 4) * 15 + 95 : Math.sin(frame * 1.5) * 6 + 85;
      ctx.beginPath();
      ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = isAiSpeaking ? 'rgba(13, 148, 136, 0.15)' : 'rgba(2, 132, 199, 0.10)';
      ctx.fill();

      // Outer ring border
      ctx.beginPath();
      ctx.arc(centerX, centerY, 75, 0, Math.PI * 2);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#0d9488';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // AI Doctor Face
      ctx.beginPath();
      ctx.arc(centerX, centerY - 10, 45, 0, Math.PI * 2);
      ctx.fillStyle = '#f1f5f9';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#cbd5e1';
      ctx.stroke();

      // Eyes
      const eyeBlink = Math.sin(frame * 0.5) > 0.96 ? 2 : 7;
      ctx.beginPath();
      ctx.ellipse(centerX - 16, centerY - 18, 7, eyeBlink, 0, 0, Math.PI * 2);
      ctx.ellipse(centerX + 16, centerY - 18, 7, eyeBlink, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0284c7';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(centerX - 14, centerY - 20, 2.5, 0, Math.PI * 2);
      ctx.arc(centerX + 18, centerY - 20, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Animated mouth (opens/pulses when speaking)
      ctx.beginPath();
      if (isAiSpeaking) {
        const mouthHeight = Math.abs(Math.sin(frame * 8)) * 10 + 4;
        ctx.ellipse(centerX, centerY + 10, 10, mouthHeight, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#0f766e';
        ctx.fill();
      } else {
        ctx.arc(centerX, centerY + 8, 10, 0.1 * Math.PI, 0.9 * Math.PI, false);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#0d9488';
        ctx.stroke();
      }

      // Medical emblem
      ctx.beginPath();
      ctx.rect(centerX - 25, centerY + 30, 50, 25);
      ctx.fillStyle = '#0d9488';
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(centerX - 4, centerY + 34, 8, 16);
      ctx.fillRect(centerX - 8, centerY + 38, 16, 8);

      // Sound Wave Spectrum
      ctx.fillStyle = isAiSpeaking ? '#0d9488' : isListeningSpeech ? '#f59e0b' : '#cbd5e1';
      for (let i = 0; i < 24; i++) {
        const waveH = isAiSpeaking 
          ? Math.abs(Math.sin(frame * 6 + i * 0.5)) * 30 + 8
          : isListeningSpeech 
          ? Math.abs(Math.sin(frame * 8 + i * 0.4)) * 25 + 10
          : Math.abs(Math.sin(frame * 1.5 + i * 0.3)) * 8 + 4;
        ctx.fillRect(70 + i * 14, canvas.height - 30 - waveH / 2, 8, waveH);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [isVideoOn, isAiSpeaking, isListeningSpeech]);

  if (!activeConsultation) return null;

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendChat = (e) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userQuery = chatInput;
    const userMsg = { 
      sender: 'Patient', 
      text: userQuery, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setTranscriptPreview('');

    // Generate AI response
    setTimeout(() => {
      const responseObj = generateAiDoctorResponse(userQuery);
      
      const aiMsg = { 
        sender: 'AI Doctor', 
        text: responseObj.text, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };

      setChatMessages(prev => [...prev, aiMsg]);
      setClinicalNotes(prev => prev + `\n\n• Patient Query: "${userQuery}"\n• AI Advice: ${responseObj.text}`);
      
      if (responseObj.meds && responseObj.meds[0]) {
        setRxForm({
          medicationName: responseObj.meds[0],
          dosage: "1 tablet 3 times daily after meals",
          duration: "5 Days",
          diagnosis: `Virtual Triage: ${userQuery}`
        });
      }

      // Speak response aloud
      speakAiText(responseObj.text);

    }, 800);
  };

  const handleIssueRx = (e) => {
    e.preventDefault();
    issuePrescription(rxForm);
    setRxIssuedSuccess(true);
    setTimeout(() => setRxIssuedSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 flex flex-col overflow-hidden text-slate-900 font-sans">
      
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-900 flex items-center space-x-2">
              <span>MediBridge AI Voice & Video Consultation Studio</span>
              <ShieldCheck className="w-4 h-4 text-teal-600" />
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Consultant: <span className="text-teal-700 font-bold">Dr. MediBridge AI Specialist</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => {
              if (isVoiceAudioEnabled) window.speechSynthesis?.cancel();
              setIsVoiceAudioEnabled(!isVoiceAudioEnabled);
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1.5 transition-all ${
              isVoiceAudioEnabled 
                ? 'bg-teal-50 border-teal-300 text-teal-800' 
                : 'bg-slate-100 border-slate-200 text-slate-500'
            }`}
            title="Toggle AI Doctor Voice Speech"
          >
            {isVoiceAudioEnabled ? <Volume2 className="w-4 h-4 text-teal-600" /> : <VolumeX className="w-4 h-4" />}
            <span>{isVoiceAudioEnabled ? 'AI Voice ON' : 'Mute Voice'}</span>
          </button>

          <div className="bg-slate-100 border border-slate-300 px-3 py-1.5 rounded-xl flex items-center space-x-2 text-xs font-mono font-bold text-slate-700">
            <Clock className="w-4 h-4 text-teal-600" />
            <span>{formatTime(callSeconds)}</span>
          </div>

          <button
            onClick={endVideoRoom}
            className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-all shadow-md"
          >
            <PhoneOff className="w-4 h-4" />
            <span>End Call</span>
          </button>
        </div>
      </div>

      {/* Medical AI Disclaimer Bar */}
      <div className="bg-amber-50 border-b border-amber-200 px-6 py-2 flex items-center justify-between text-xs text-amber-900 font-medium">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>AI Consultation Disclaimer:</strong> This video call is conducted by MediBridge AI. While AI recommendations are based on clinical triage data, AI models are liable to mistakes. Consulting a human doctor is recommended for official treatment.
          </span>
        </div>
        <span className="bg-amber-200 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase shrink-0">
          Demo AI Mode
        </span>
      </div>

      {/* Main Body */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        
        {/* Left Column: AI Video Room (8 cols) */}
        <div className="lg:col-span-8 bg-slate-100 relative flex flex-col justify-between p-6">
          
          {/* Main AI Avatar Screen */}
          <div className="relative flex-1 bg-white rounded-3xl overflow-hidden border border-slate-200 flex items-center justify-center shadow-md">
            
            {isVideoOn ? (
              <canvas
                ref={canvasRef}
                width={800}
                height={500}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center space-y-3 p-8">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <VideoOff className="w-8 h-8" />
                </div>
                <p className="text-sm font-semibold text-slate-500">Video Canvas Paused</p>
              </div>
            )}

            {/* AI Status Badge */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-200 flex items-center space-x-2 text-xs font-bold text-slate-800 shadow-sm">
              <span className={`w-2.5 h-2.5 rounded-full ${isAiSpeaking ? 'bg-teal-500 animate-ping' : isListeningSpeech ? 'bg-amber-500 animate-ping' : 'bg-slate-400'}`}></span>
              <span>
                {isAiSpeaking 
                  ? 'Dr. MediBridge AI is Speaking...' 
                  : isListeningSpeech 
                  ? '🎙️ Listening to your Voice...' 
                  : 'Dr. MediBridge AI (Ready)'}
              </span>
            </div>

            {/* Live Speech Recognition Overlay */}
            {isListeningSpeech && (
              <div className="absolute top-16 left-4 right-4 bg-amber-500/90 text-slate-950 px-4 py-2.5 rounded-2xl shadow-xl border border-amber-300 flex items-center space-x-3 text-xs font-bold animate-pulse">
                <Mic className="w-5 h-5 text-slate-950 animate-spin" />
                <span className="truncate">"{transcriptPreview || 'Listening to your voice...'}"</span>
              </div>
            )}

            {/* Patient Picture-in-Picture (PiP) */}
            <div className="absolute bottom-4 right-4 w-44 h-32 bg-slate-900 rounded-2xl overflow-hidden border-2 border-teal-500 shadow-xl">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1 left-2 text-[10px] font-bold text-white bg-slate-900/80 px-1.5 py-0.5 rounded">
                You (Patient)
              </div>
            </div>

          </div>

          {/* Floating Dock with Voice Mic Recognition Trigger */}
          <div className="mt-4 flex items-center justify-center space-x-4 bg-white border border-slate-200 px-6 py-3 rounded-2xl max-w-lg mx-auto shadow-lg">
            
            {/* Live Voice Microphone Recognition Button */}
            <button
              onClick={toggleVoiceListening}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl font-bold text-xs transition-all shadow-md ${
                isListeningSpeech 
                  ? 'bg-amber-500 text-slate-950 animate-pulse ring-4 ring-amber-300' 
                  : 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white'
              }`}
              title="Speak directly to AI Doctor using your microphone"
            >
              <Mic className="w-4 h-4" />
              <span>{isListeningSpeech ? '🎙️ Listening... Tap to Stop' : '🎤 Speak to AI Doctor'}</span>
            </button>

            <button
              onClick={() => setIsMicOn(!isMicOn)}
              className={`p-3 rounded-2xl transition-all ${
                isMicOn ? 'bg-slate-100 hover:bg-slate-200 text-slate-800' : 'bg-red-600 text-white'
              }`}
              title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
            >
              {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-3 rounded-2xl transition-all ${
                isVideoOn ? 'bg-slate-100 hover:bg-slate-200 text-slate-800' : 'bg-red-600 text-white'
              }`}
              title={isVideoOn ? 'Turn Off Camera' : 'Turn On Camera'}
            >
              {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button
              onClick={endVideoRoom}
              className="p-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white transition-all shadow-md"
              title="Leave Consultation"
            >
              <PhoneOff className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Right Column: AI Workspace (4 cols) */}
        <div className="lg:col-span-4 bg-white border-l border-slate-200 flex flex-col justify-between overflow-hidden">
          
          {/* Workspace Tabs Header */}
          <div className="flex border-b border-slate-200 bg-slate-50 p-2 gap-1">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'chat' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
              <span>AI Voice & Chat</span>
            </button>

            <button
              onClick={() => setActiveTab('notes')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'notes' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-cyan-600" />
              <span>Clinical Chart</span>
            </button>

            <button
              onClick={() => setActiveTab('prescription')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'prescription' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Pill className="w-3.5 h-3.5 text-emerald-600" />
              <span>Issue Digital Rx</span>
            </button>
          </div>

          {/* Workspace Tab Contents */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            
            {/* Tab 1: Voice & Chat */}
            {activeTab === 'chat' && (
              <div className="h-full flex flex-col justify-between space-y-4">
                
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`p-3.5 rounded-2xl text-xs space-y-1 ${
                        msg.sender === 'Patient'
                          ? 'bg-teal-600 text-white ml-6 shadow-sm'
                          : 'bg-slate-100 text-slate-800 mr-6 border border-slate-200'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] opacity-75 font-bold">
                        <span>{msg.sender}</span>
                        <span>{msg.time}</span>
                      </div>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  ))}
                </div>

                {/* Microphone & Text Input */}
                <form onSubmit={handleSendChat} className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={toggleVoiceListening}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isListeningSpeech ? 'bg-amber-500 text-slate-950 animate-pulse border-amber-400' : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                      }`}
                      title="Speak using microphone"
                    >
                      <Mic className="w-4 h-4" />
                    </button>

                    <input
                      type="text"
                      placeholder={isListeningSpeech ? "Listening to your voice..." : "Type or speak your health question..."}
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:ring-2 focus:ring-teal-500 text-slate-900"
                    />
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white p-2.5 rounded-xl shadow-md transition-all"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center">
                    💡 Click <strong>🎤 Speak to AI Doctor</strong> or tap the microphone icon to speak directly.
                  </p>
                </form>

              </div>
            )}

            {/* Tab 2: Clinical Chart */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-teal-600" />
                  <span>AI Triage Clinical Notes</span>
                </h3>

                <textarea
                  rows="12"
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 outline-none focus:ring-2 focus:ring-teal-500 leading-relaxed font-mono"
                  placeholder="Notes recorded during AI consultation..."
                />
              </div>
            )}

            {/* Tab 3: Issue Digital E-Prescription */}
            {activeTab === 'prescription' && (
              <form onSubmit={handleIssueRx} className="space-y-4">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-2">
                  <Pill className="w-4 h-4 text-emerald-600" />
                  <span>Generate AI Digital Prescription</span>
                </h3>

                {rxIssuedSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-xs font-semibold flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Prescription issued & synced to Patient Wallet & E-Pharmacy!</span>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Diagnosis Triage</label>
                  <input
                    type="text"
                    required
                    value={rxForm.diagnosis}
                    onChange={(e) => setRxForm({ ...rxForm, diagnosis: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Medication Name & Dosage</label>
                  <input
                    type="text"
                    required
                    value={rxForm.medicationName}
                    onChange={(e) => setRxForm({ ...rxForm, medicationName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Frequency</label>
                    <input
                      type="text"
                      required
                      value={rxForm.dosage}
                      onChange={(e) => setRxForm({ ...rxForm, dosage: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Duration</label>
                    <input
                      type="text"
                      required
                      value={rxForm.duration}
                      onChange={(e) => setRxForm({ ...rxForm, duration: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Sign & Issue E-Prescription</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
