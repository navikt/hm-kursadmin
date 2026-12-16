import { LocalAlert } from '@navikt/ds-react';
import { useVarsel } from '../hooks/useVarsel';

interface Props {
	onLukk: () => void;
}

const VarselMelding = ({ onLukk }: Props) => {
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
							onClick={() => {
								onLukk();
								lukkVarsel();
							}}
						/>
					</LocalAlert.Header>
				</LocalAlert>
			)}
		</div>
	);
};

export default VarselMelding;
