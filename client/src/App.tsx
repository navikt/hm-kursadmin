import { useRef, useState } from 'react';
import {
	BodyShort,
	HStack,
	InternalHeader,
	Loader,
	LocalAlert,
	VStack,
} from '@navikt/ds-react';
import Tabell from './components/Tabell/Tabell';
import Filtrering from './components/Filtrering/Filtrering';
import KursChips from './components/KursChips';
import ThemeSwitcher from './components/ThemeSwitcher';
import VarselMelding from './components/VarselMelding';
import RolleSwitcher from './components/RolleSwitcher/RolleSwitcher';
import { useQuery } from '@tanstack/react-query';
import type { Person } from './types/person';
import { kursliste, type Kurs } from './types/kurs';
import { BASE_URL, beskrivFeil } from './helpers/utils';
import type { KursadminBruker } from './types/kursadminbruker';

function App() {
	const tabellRef = useRef<HTMLElement>(null);
	const [sokeverdi, setSokeverdi] = useState('');
	const [statusDel2Verdi, setStatusDel2Verdi] = useState('');
	const [valgtkurs, setValgtkurs] = useState<Kurs>(kursliste[0]);
	const [errors, setErrors] = useState<Array<{ id: string; message: string }>>(
		[],
	);

	const {
		isPending: isPendingPersoner,
		error: errorPersoner,
		data: personer = [],
	} = useQuery<Person[]>({
		queryKey: ['personer', valgtkurs.id],
		queryFn: async () => {
			const response = await fetch(`${BASE_URL}/personer/${valgtkurs.id}`);
			if (!response.ok) {
				throw new Error(
					beskrivFeil(response.status, 'Kunne ikke hente personer'),
				);
			}
			const data = await response.json();
			return data.personer;
		},
	});

	const {
		isPending: isPendingBruker,
		error: errorBruker,
		data: bruker,
	} = useQuery<KursadminBruker>({
		queryKey: ['meg'],
		retry: false,
		queryFn: async () => {
			const response = await fetch(`${BASE_URL}/meg`);
			if (!response.ok) {
				throw new Error(
					beskrivFeil(response.status, 'Kunne ikke hente Kursadminbruker'),
				);
			}
			const data = await response.json();
			return data;
		},
	});

	const addError = (errorMessage: string) => {
		const errorId = Date.now().toString();
		setErrors((prev) => [...prev, { id: errorId, message: errorMessage }]);
	};

	const clearAllErrors = () => {
		setErrors([]);
	};

	const removeError = (errorId: string) => {
		setErrors((prev) => prev.filter((error) => error.id !== errorId));
	};

	const allErrors = [
		...(errorPersoner
			? [{ id: 'query-personer-error', message: errorPersoner.message }]
			: []),
		...(errorBruker
			? [{ id: 'query-meg-error', message: errorBruker.message }]
			: []),
		...errors,
	];

	if (isPendingBruker) {
		return (
			<main>
				<a href="#hovedinnhold" className="sr-only sr-only-focusable">
					Hopp til hovedinnhold
				</a>
				<InternalHeader>
					<InternalHeader.Title as="h1">
						Godkjenningskurs - fullførte kurs
					</InternalHeader.Title>
				</InternalHeader>
				<VStack gap="space-16" align="center" padding={'space-32'}>
					<Loader size="3xlarge" title="Laster..." />
					<BodyShort>Laster...</BodyShort>
				</VStack>
			</main>
		);
	}

	return (
		<main>
			<a href="#hovedinnhold" className="sr-only sr-only-focusable">
				Hopp til hovedinnhold
			</a>
			{(globalThis.appSettings.USE_MSW ||
				globalThis.appSettings.NAIS_CLUSTER_NAME === 'dev-gcp') && (
				<RolleSwitcher />
			)}
			<InternalHeader>
				<InternalHeader.Title as="h1">
					Godkjenningskurs - fullførte kurs
				</InternalHeader.Title>
			</InternalHeader>

			<VStack margin="space-20" gap="space-16" id="hovedinnhold">
				<HStack
					align="start"
					justify="space-between"
					wrap={false}
					gap="space-4"
				>
					<KursChips valgtkurs={valgtkurs} setValgtkurs={setValgtkurs} />
					<div style={{ flexShrink: 0 }}>
						<ThemeSwitcher />
					</div>
				</HStack>
				<Filtrering
					sokeverdi={sokeverdi}
					setSokeverdi={setSokeverdi}
					statusDel2Verdi={statusDel2Verdi}
					setStatusDel2Verdi={setStatusDel2Verdi}
					valgtkurs={valgtkurs}
				/>
				<VStack gap="space-8">
					{allErrors.map((err) => (
						<LocalAlert key={err.id} status="error">
							<LocalAlert.Header>
								<LocalAlert.Title>Feil</LocalAlert.Title>
								<LocalAlert.CloseButton onClick={() => removeError(err.id)} />
							</LocalAlert.Header>
							<LocalAlert.Content>{err.message}</LocalAlert.Content>
						</LocalAlert>
					))}
				</VStack>
				<VarselMelding onLukk={() => tabellRef.current?.focus()} />
				<section
					ref={tabellRef}
					aria-label="Kursdeltakere"
					tabIndex={-1}
				>
					<Tabell
						sokeverdi={sokeverdi}
						statusDel2Verdi={statusDel2Verdi}
						personer={personer}
						isPending={isPendingPersoner}
						onError={addError}
						onClearErrors={clearAllErrors}
						valgtkurs={valgtkurs}
						bruker={bruker}
					/>
				</section>
			</VStack>
		</main>
	);
}

export default App;
