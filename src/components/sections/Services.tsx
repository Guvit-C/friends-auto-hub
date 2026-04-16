import { BentoCard } from '../ui/BentoCard';
import { 
  Car, 
  UserSwitch, 
  FileText, 
  Receipt, 
  Headset 
} from '@phosphor-icons/react';

const services = [
  {
    id: 'registration',
    title: 'Vehicle Registration',
    description: 'Initial legal documentation for brand-new vehicles. We handle everything from chassis verification to smart card issuance.',
    icon: Car,
    span: 'lg:col-span-2',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'transfer',
    title: 'Ownership Transfer',
    description: 'Legal title transfer with Biometric Verification coordination.',
    icon: UserSwitch,
    span: 'lg:col-span-1',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 'correction',
    title: 'Record Correction',
    description: 'Fixing errors on Smart Cards or Excise records (CNIC, colors, engine specs).',
    icon: FileText,
    span: 'lg:col-span-1',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    id: 'tax',
    title: 'Token Tax Management',
    description: 'Calculation and processing via e-Pay with digital receipts.',
    icon: Receipt,
    span: 'lg:col-span-1',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 'consultation',
    title: 'Excise Consultation',
    description: 'Expert advice on permits, duplicate cards, and commercial licenses.',
    icon: Headset,
    span: 'lg:col-span-1',
    color: 'bg-rose-50 text-rose-600',
  }
];

export const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
            Comprehensive <span className="text-emerald-600">Solutions</span>
          </h2>
          <p className="text-slate-500 max-w-[60ch]">
            Professional assistance for all your motor vehicle requirements under one roof. Authorized and trusted by thousands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <BentoCard 
              key={service.id} 
              className={service.span}
              delay={index * 0.1}
            >
              <div className={`w-12 h-12 rounded-2xl ${service.color} flex items-center justify-center mb-6`}>
                <service.icon size={24} weight="duotone" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between group-hover:border-slate-200 transition-colors">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">View Details</span>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <Car size={16} />
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
};
