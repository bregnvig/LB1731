export interface Address {
  street: string;
  streetNumber: string;
  floor: string;
  zip: string;
  city: string;
}

export const emptyAddress: Address = { street: '', streetNumber: '', floor: '', zip: '', city: '' };
