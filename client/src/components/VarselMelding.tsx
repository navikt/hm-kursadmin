import { LocalAlert } from '@navikt/ds-react';
import { useVarsel } from '../hooks/useVarsel';

const VarselMelding = () => {
	const { varsel, lukkVarsel } = useVarsel();

	return (
		<div
			role="status"
			aria-atomic="true"
			className={varsel ? 'varsel-melding' : 'sr-only'}
		>
			{varsel && (
				<LocalAlert
					status={varsel.type === 'info' ? 'announcement' : 'success'}
					role="region"
					aria-label="Bekreftelse"
				>
					<LocalAlert.Header>
						<LocalAlert.Title>{varsel.melding}</LocalAlert.Title>
						<LocalAlert.CloseButton
							aria-label="Lukk melding"
							onClick={lukkVarsel}
						/>
					</LocalAlert.Header>
				</LocalAlert>
			)}
		</div>
	);
};

export default VarselMelding;
