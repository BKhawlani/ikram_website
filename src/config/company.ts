interface CompanyConfig {
  nameKey: "companyName";
  logo: { src: string; width: number; height: number };
  contact: {
    email: string;
    address?: {
      label: "footerAddress";
      postalCode: string;
      unclassifiedNumbers: readonly string[];
    };
    phone?: string;
    mapUrl?: string;
  };
  legal: {
    privacyPolicy?: `/${string}`;
  };
  social?: readonly { name: string; url: string }[];
}

export const company: CompanyConfig = {
  nameKey: "companyName",
  logo: { src: "/images/brand/logo.png", width: 1448, height: 1086 },
  contact: {
    email: "info@ikram.sa",
    address: {
      label: "footerAddress",
      postalCode: "24343",
      unclassifiedNumbers: ["3736", "6794"],
    },
  },
  legal: {},
};
