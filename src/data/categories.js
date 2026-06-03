import {
  Activity,
  BadgePlus,
  BriefcaseMedical,
  ShieldCheck,
  ShowerHead,
  Syringe,
  UserRoundCheck,
} from 'lucide-react'

export const categories = [
  {
    id: 'proteccion-personal',
    name: 'Protección personal',
    description: 'Guantes, mascarillas y protección para cuidado seguro.',
    icon: ShieldCheck,
    colors: 'from-petrol-50 via-white to-health-50 text-petrol-800 border-petrol-100',
  },
  {
    id: 'curaciones',
    name: 'Curaciones',
    description: 'Gasas, vendas, telas y soluciones de apoyo para curaciones.',
    icon: BriefcaseMedical,
    colors: 'from-health-50 via-white to-petrol-50 text-health-700 border-health-100',
  },
  {
    id: 'higiene-desinfeccion',
    name: 'Higiene y desinfección',
    description: 'Productos para higiene de manos, espacios y superficies.',
    icon: ShowerHead,
    colors: 'from-trust-50 via-white to-health-50 text-trust-700 border-trust-100',
  },
  {
    id: 'cuidado-adulto-mayor',
    name: 'Cuidado adulto mayor',
    description: 'Apoyo diario para adultos mayores, familias y cuidadores.',
    icon: UserRoundCheck,
    colors: 'from-health-50 via-white to-petrol-50 text-health-700 border-health-100',
  },
  {
    id: 'jeringas-insumos-clinicos',
    name: 'Jeringas e insumos clínicos',
    description: 'Jeringas e insumos para necesidades clínicas específicas.',
    icon: Syringe,
    colors: 'from-sky-50 via-white to-petrol-50 text-sky-700 border-sky-100',
  },
  {
    id: 'equipos-medicos',
    name: 'Equipos médicos',
    description: 'Equipos de apoyo y control básico para uso domiciliario.',
    icon: Activity,
    colors: 'from-petrol-50 via-white to-slate-50 text-petrol-800 border-petrol-100',
  },
  {
    id: 'ortopedia',
    name: 'Ortopedia',
    description: 'Apoyo a movilidad, recuperación y estabilidad diaria.',
    icon: BadgePlus,
    colors: 'from-slate-50 via-white to-trust-50 text-slate-700 border-slate-200',
  },
]

export const getCategoryByName = (name) =>
  categories.find((category) => category.name === name)
