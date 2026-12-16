import {
	type PropsWithChildren,
	useState,
	useCallback,
	useMemo,
} from 'react';
import {
	VarselContext,
	type Varsel,
	type VarselType,
} from '../contexts/VarselContext';

const VarselProvider = ({ children }: PropsWithChildren) => {
	const [varsel, setVarsel] = useState<Varsel | null>(null);

	const visVarsel = useCallback(
		(melding: string, type: VarselType = 'success') => {
			setVarsel({ melding, type });
		},
		[],
	);

	const lukkVarsel = useCallback(() => setVarsel(null), []);

	const contextValue = useMemo(
		() => ({ varsel, visVarsel, lukkVarsel }),
		[varsel, visVarsel, lukkVarsel],
	);

	return (
		<VarselContext.Provider value={contextValue}>
			{children}
		</VarselContext.Provider>
	);
};

export default VarselProvider;
