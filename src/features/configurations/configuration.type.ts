type Brand = {
  id: string;
  name: string;
  imgUrl?: string;
  createdAt: string;
  updatedAt: string;
  vehicles: Vehicle[];
};

export type Color = {
  id: string;
  name: string;
  hexCode: string;
  isDefault?: boolean;
  imgUrl?: string;
  frontImageUrl?: string;
  sideImageUrl?: string;
  backImageUrl?: string;
  createdAt: string;
  updatedAt: string;
  price?: number;
  vehicles?: Vehicle[];
};

export type Engine = {
  id: string;
  name: string;
  transmission: string;
  consumption: number;
  emissions: number;
  power: number;
  fuel: string;
  createdAt: string;
  updatedAt: string;
  price?: number;
  vehicles?: Vehicle[];
};

export type Optional = {
  id: string;
  name: string;
  category: "alimentazione" | "sicurezza" | "comodità" | "accessori";
  description: string;
  setups: Setup[];
  createdAt: string;
  updatedAt: string;
  price?: number;
  isIncluded?: boolean;
  vehicles?: Vehicle[];
};

export type Setup = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  price?: number;
  optionals?: Optional[];
  vehicles?: Vehicle[];
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  emailVerifiedAt: string;
  email: string;
  role: "admin" | "user";
  configurations?: Configuration[];
};

export type Vehicle = {
  id: string;
  name: string;
  bodyType:
    | "berlina"
    | "due volumi"
    | "suv"
    | "monovolume"
    | "coupe"
    | "cabriolet"
    | "furgone"
    | "autobus"
    | "camion";
  seats: number;
  basePrice: number;
  defaultColor?: Color;
  createdAt: string;
  updatedAt: string;
  engines?: Engine[];
  colors?: Color[];
  brand?: Brand;
  setups?: Setup[];
};

export type Configuration = {
  id: string;
  name: string;
  vehiclePrice: number;
  enginePrice: number;
  setupPrice: number;
  colorPrice: number;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
  user?: User;
  vehicle?: Vehicle;
  engine?: Engine;
  setup?: Setup;
  color?: Color;
  optionals?: Optional[];
};

export const configurationOrderBy = [
  {
    label: "Più recenti",
    value: "created_at:desc",
  },
  {
    label: "Meno recenti",
    value: "created_at:asc",
  },
];
