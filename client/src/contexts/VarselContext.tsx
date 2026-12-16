import { createContext } from 'react';

export type VarselType = 'success' | 'info';

export interface Varsel {
	melding: string;
	type: VarselType;
}

interface VarselContextType {
	varsel: Varsel | null;
	visVarsel: (melding: string, type?: VarselType) => void;
	lukkVarsel: () => void;
}

export const VarselContext = createContext<VarselContextType>({
	varsel: null,
	visVarsel: () => {},
	lukkVarsel: () => {},
});
