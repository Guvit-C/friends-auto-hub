import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Textarea } from './ui/Textarea';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  UploadSimple, 
  WhatsappLogo,
  ShieldCheck
} from '@phosphor-icons/react';
import { cn } from '../lib/utils';

interface FormData {
  name: string;
  whatsapp: string;
  location: string;
  serviceType: string;
  regNumber: string;
  makeModel: string;
  additionalNotes: string;
  preferredTime: string;
}

const initialData: FormData = {
  name: '',
  whatsapp: '',
  location: '',
  serviceType: '',
  regNumber: '',
  makeModel: '',
  additionalNotes: '',
  preferredTime: '',
};

const punjabCities = [
  { value: 'lahore', label: 'Lahore' },
  { value: 'faisalabad', label: 'Faisalabad' },
  { value: 'rawalpindi', label: 'Rawalpindi' },
  { value: 'multan', label: 'Multan' },
  { value: 'gujranwala', label: 'Gujranwala' },
  { value: 'sialkot', label: 'Sialkot' },
  { value: 'bahawalpur', label: 'Bahawalpur' },
];

const services = [
  { value: 'registration', label: 'Vehicle Registration' },
  { value: 'transfer', label: 'Ownership Transfer' },
  { value: 'correction', label: 'Record Correction' },
  { value: 'tax', label: 'Token Tax Management' },
  { value: 'consultation', label: 'General Excise Consultation' },
];

const contactTimes = [
  { value: 'morning', label: 'Morning (9 AM - 12 PM)' },
  { value: 'afternoon', label: 'Afternoon (1 PM - 4 PM)' },
  { value: 'evening', label: 'Evening (5 PM - 8 PM)' },
];

interface DynamicFormProps {
  onBack: () => void;
}

export const DynamicForm: React.FC<DynamicFormProps> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = 4;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleChange = (field: keyof FormData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const isVehicleService = ['registration', 'transfer', 'correction', 'tax'].includes(data.serviceType);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Store in localStorage as requested (taste skill)
    const submissions = JSON.parse(localStorage.getItem('fah_submissions') || '[]');
    submissions.push({ ...data, id: Date.now(), timestamp: new Date().toISOString() });
    localStorage.setItem('fah_submissions', JSON.stringify(submissions));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-primary-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-[3rem] p-10 shadow-2xl text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={40} weight="fill" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tighter">Request Received!</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Your government paperwork is now in expert hands. Our team will reach out shortly for {services.find(s => s.value === data.serviceType)?.label}.
          </p>
          
          <div className="bg-emerald-50 p-6 rounded-2xl mb-8 flex flex-col items-center">
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2">Instant Assistant</p>
            <div className="flex items-center gap-3 text-emerald-900 font-bold text-xl">
              <WhatsappLogo weight="fill" className="text-emerald-600" />
              +92 300 1234567
            </div>
            <p className="text-xs text-emerald-600 mt-2 italic">Mention order ID #{Date.now().toString().slice(-6)}</p>
          </div>

          <Button variant="outline" className="w-full" onClick={onBack}>
            Return to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-50 py-12 px-6 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors mb-12 group"
        >
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium uppercase tracking-widest">Quit Registration</span>
        </button>

        {/* Progress Tracker */}
        <div className="mb-12">
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-emerald-600"
              initial={{ width: "0%" }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            />
          </div>
          <div className="flex justify-between mt-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Step {step} of {totalSteps}</span>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-tighter">
              {step === 1 && "Personal Details"}
              {step === 2 && "Service Priority"}
              {step === 3 && (isVehicleService ? "Vehicle Profile" : "General Info")}
              {step === 4 && "Final Details"}
            </span>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-diffusion border border-slate-100 liquid-glass relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tighter">Client Basics</h3>
                    <p className="text-sm text-slate-500">Let's start with who you are and where we can reach you.</p>
                  </div>
                  <div className="space-y-6">
                    <Input 
                      label="Your Full Name" 
                      placeholder="e.g. Ali Ahmed"
                      value={data.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    <Input 
                      label="WhatsApp Number" 
                      placeholder="+92 3XX XXXXXXX"
                      tooltip="We use WhatsApp for quick updates on your file status and biometric timings."
                      type="tel"
                      value={data.whatsapp}
                      onChange={(e) => handleChange('whatsapp', e.target.value)}
                    />
                    <Select 
                      label="Location (Punjab Region)" 
                      options={punjabCities}
                      value={data.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tighter">Service Selection</h3>
                    <p className="text-sm text-slate-500">Pick the primary service you require assistance with.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {services.map((service) => (
                      <button
                        key={service.value}
                        onClick={() => handleChange('serviceType', service.value)}
                        className={cn(
                          "p-6 rounded-2xl border-2 text-left transition-all group flex items-start gap-4",
                          data.serviceType === service.value 
                            ? "border-emerald-600 bg-emerald-50" 
                            : "border-slate-100 bg-slate-50 hover:border-slate-200"
                        )}
                      >
                        <div className={cn(
                          "w-5 h-5 rounded-full border-2 mt-1 flex items-center justify-center transition-all",
                          data.serviceType === service.value ? "border-emerald-600 bg-emerald-600" : "border-slate-300"
                        )}>
                          {data.serviceType === service.value && <div className="w-2 h-2 rounded-full bg-white shadow-sm" />}
                        </div>
                        <div>
                          <p className={cn("font-bold", data.serviceType === service.value ? "text-emerald-900" : "text-slate-700")}>
                            {service.label}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tighter">
                      {isVehicleService ? "Vehicle Information" : "Details"}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {isVehicleService 
                        ? "We need these to verify your vehicle record in the Excise database." 
                        : "Please provide any specific details about your query."}
                    </p>
                  </div>
                  <div className="space-y-6">
                    {isVehicleService ? (
                      <>
                        <Input 
                          label="Registration Number" 
                          placeholder="e.g. LEC-24-1234"
                          tooltip="Required to check physical status and tax records at Excise Office."
                          value={data.regNumber}
                          onChange={(e) => handleChange('regNumber', e.target.value)}
                        />
                        <Input 
                          label="Vehicle Make & Model" 
                          placeholder="e.g. Honda Civic 2022"
                          value={data.makeModel}
                          onChange={(e) => handleChange('makeModel', e.target.value)}
                        />
                      </>
                    ) : (
                      <Textarea 
                        label="Describe your query" 
                        placeholder="Tell us more about how we can help you..."
                        value={data.additionalNotes}
                        onChange={(e) => handleChange('additionalNotes', e.target.value)}
                      />
                    )}
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tighter">Finalizing Request</h3>
                    <p className="text-sm text-slate-500">Almost there! Add any final files or preferences.</p>
                  </div>
                  <div className="space-y-6">
                    {/* Simulated Uploads */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Recommended Uploads</label>
                      <div className="border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-slate-100 hover:border-emerald-300 transition-all cursor-pointer group">
                        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 mb-4 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                          <UploadSimple size={24} />
                        </div>
                        <p className="font-bold text-slate-900 mb-1">
                          {data.serviceType === 'transfer' ? "Upload Smart Card Photo" : "Upload Supporting Documents"}
                        </p>
                        <p className="text-xs text-slate-500">PDF, PNG, JPG (Max 5MB)</p>
                      </div>
                    </div>

                    <Select 
                      label="Preferred Contact Time" 
                      options={contactTimes}
                      value={data.preferredTime}
                      onChange={(e) => handleChange('preferredTime', e.target.value)}
                    />
                    
                    {isVehicleService && (
                      <Textarea 
                        label="Additional Details (Optional)" 
                        placeholder="Anything else we should know?"
                        value={data.additionalNotes}
                        onChange={(e) => handleChange('additionalNotes', e.target.value)}
                      />
                    )}
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex gap-4">
            {step > 1 && (
              <Button 
                variant="outline" 
                onClick={prevStep}
                disabled={isSubmitting}
                className="flex-1 rounded-2xl"
              >
                Back
              </Button>
            )}
            <Button 
              onClick={step === totalSteps ? handleSubmit : nextStep}
              className="flex-[2] rounded-2xl group"
              disabled={isSubmitting || (step === 2 && !data.serviceType)}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                <>
                  {step === totalSteps ? "Confirm Registration" : "Continue"}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-4 text-slate-400">
          <ShieldCheck weight="bold" />
          <span className="text-xs font-medium uppercase tracking-widest">End-to-End Encryption Enabled</span>
        </div>
      </div>
    </div>
  );
};
