import React, { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  MapPin,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { PetImage } from '../components/PetImage';
import { PetOccurrence, PetSize, PetSpecies, UserProfile } from '../types/pet';

interface RegisterPetViewProps {
  initialMode: 'perdido' | 'encontrado';
  user: UserProfile;
  onBack: () => void;
  onSubmitPet: (
    petData: Omit<PetOccurrence, 'id' | 'distanceMeters' | 'ownerId' | 'createdAt'>,
  ) => void;
}

const NEIGHBORHOOD_PRESETS: Record<
  string,
  { coords: { x: number; y: number }; defaultAddress: string }
> = {
  'Vila Mariana': {
    coords: { x: 42, y: 44 },
    defaultAddress: 'Rua Vergueiro · Vila Mariana, SP',
  },
  Paraíso: {
    coords: { x: 62, y: 34 },
    defaultAddress: 'Próximo ao Metrô Paraíso · Av. Paulista, SP',
  },
  Aclimação: {
    coords: { x: 26, y: 60 },
    defaultAddress: 'Parque da Aclimação · Aclimação, SP',
  },
  Moema: {
    coords: { x: 74, y: 70 },
    defaultAddress: 'Alameda dos Maracatins · Moema, SP',
  },
  Saúde: {
    coords: { x: 52, y: 78 },
    defaultAddress: 'Av. Jabaquara · Saúde, SP',
  },
};

export const RegisterPetView: React.FC<RegisterPetViewProps> = ({
  initialMode,
  user,
  onBack,
  onSubmitPet,
}) => {
  const [mode, setMode] = useState<'perdido' | 'encontrado'>(initialMode);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('Cachorro');
  const [breed, setBreed] = useState('');
  const [size, setSize] = useState<PetSize>('Médio');
  const [color, setColor] = useState('');
  const [features, setFeatures] = useState('');
  const [neighborhood, setNeighborhood] = useState(user.neighborhood || 'Vila Mariana');
  const [address, setAddress] = useState(
    NEIGHBORHOOD_PRESETS[user.neighborhood]?.defaultAddress ||
      'Rua Vergueiro · Vila Mariana, SP',
  );
  const [dateISO, setDateISO] = useState('2026-12-07');
  const [phone, setPhone] = useState('(11) 99999-0000');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setErrorMsg('Escolha uma fotografia menor que 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setErrorMsg('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNeighborhoodChange = (next: string) => {
    setNeighborhood(next);
    const preset = NEIGHBORHOOD_PRESETS[next];
    if (preset) {
      setAddress(preset.defaultAddress);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!color.trim()) {
      setErrorMsg('Informe a cor predominante do animal para ajudar na identificação.');
      return;
    }
    if (!address.trim()) {
      setErrorMsg('Informe o endereço ou ponto de referência aproximado.');
      return;
    }

    setErrorMsg('');
    const presetCoords = NEIGHBORHOOD_PRESETS[neighborhood]?.coords || {
      x: 48,
      y: 52,
    };

    const resolvedName =
      mode === 'perdido'
        ? name.trim() || `${species} (${breed.trim() || 'Sem nome'})`
        : name.trim() || `${species} encontrado`;

    onSubmitPet({
      name: resolvedName,
      status: mode,
      species,
      breed: breed.trim() || 'SRD',
      size,
      color: color.trim(),
      features: features.trim() || color.trim(),
      neighborhood,
      address: address.trim(),
      dateISO,
      timeLabel: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      description:
        description.trim() ||
        (mode === 'perdido'
          ? 'Animal desaparecido na região. Qualquer informação ajuda no reencontro.'
          : 'Animal avistado/abrigado na região aguardando contato do responsável.'),
      imageUrl: imagePreview,
      contactName: user.name,
      contactPhone: phone.trim() || '(11) 99999-0000',
      coords: presetCoords,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant/60 hover:bg-surface-container transition-colors"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl text-on-surface">
              {mode === 'perdido' ? 'Cadastrar animal perdido' : 'Cadastrar animal encontrado'}
            </h1>
            <p className="text-sm text-on-surface-variant">
              Preencha as características para notificar a comunidade próxima.
            </p>
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="max-w-md grid grid-cols-2 gap-1.5 p-1 rounded-full bg-surface-container">
        <button
          type="button"
          onClick={() => setMode('perdido')}
          aria-pressed={mode === 'perdido'}
          className={`min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
            mode === 'perdido'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Animal perdido
        </button>
        <button
          type="button"
          onClick={() => setMode('encontrado')}
          aria-pressed={mode === 'encontrado'}
          className={`min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
            mode === 'encontrado'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Animal encontrado
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-2xl bg-surface-container-lowest p-5 sm:p-6 border border-outline-variant/40 flex flex-col gap-4"
        >
          {/* Photo Upload */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-on-surface">
              Fotografia do animal
            </span>
            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden border border-outline-variant aspect-[16/9] max-h-64 bg-surface-container">
                <img
                  src={imagePreview}
                  alt="Pré-visualização do animal"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImagePreview('')}
                  aria-label="Remover fotografia"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-on-surface/80 text-surface-container-lowest flex items-center justify-center hover:bg-on-surface"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-lavanda-suave bg-surface p-6 text-center cursor-pointer hover:bg-primary-container/20 transition-colors">
                <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center">
                  {mode === 'perdido' ? (
                    <Upload className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Camera className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <span className="text-sm font-semibold text-on-surface">
                  {mode === 'perdido'
                    ? 'Enviar fotografia nítida do animal'
                    : 'Enviar fotografia do animal encontrado'}
                </span>
                <span className="text-xs text-on-surface-variant">
                  {mode === 'perdido'
                    ? 'Fotos nítidas ajudam o PetMatch IA a encontrar correspondências'
                    : 'Cruzaremos automaticamente com alertas de animais perdidos próximos'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          {/* Species */}
          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-semibold text-on-surface mb-1">
              Espécie
            </legend>
            <div className="grid grid-cols-3 gap-2.5">
              {(['Cachorro', 'Gato', 'Outro'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSpecies(item)}
                  aria-pressed={species === item}
                  className={`min-h-[44px] rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                    species === item
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Name & Breed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">
                {mode === 'perdido' ? 'Nome do animal' : 'Identificação (opcional)'}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={mode === 'perdido' ? 'Ex.: Thor' : 'Ex.: Golden avistado'}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">Raça</span>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="Ex.: Golden Retriever, Siamês, SRD"
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
          </div>

          {/* Color & Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">
                Cor predominante
              </span>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Ex.: Dourado claro, caramelo, branco"
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">Porte</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as PetSize)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-3.5 py-3 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              >
                <option value="Pequeno">Pequeno</option>
                <option value="Médio">Médio</option>
                <option value="Médio / Grande">Médio / Grande</option>
                <option value="Grande">Grande</option>
              </select>
            </label>
          </div>

          {/* Physical Features */}
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-on-surface">
              Características físicas e coleira
            </span>
            <input
              type="text"
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder="Ex.: Coleira azul-marinho, mancha branca no peito, dócil"
              className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          {/* Neighborhood, Date & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">Bairro</span>
              <select
                value={neighborhood}
                onChange={(e) => handleNeighborhoodChange(e.target.value)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-3.5 py-3 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              >
                {Object.keys(NEIGHBORHOOD_PRESETS).map((bairro) => (
                  <option key={bairro} value={bairro}>
                    {bairro}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">
                {mode === 'perdido' ? 'Desaparecimento' : 'Data do encontro'}
              </span>
              <input
                type="date"
                value={dateISO}
                onChange={(e) => setDateISO(e.target.value)}
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-3.5 py-3 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-on-surface">
                Telefone para contato
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 99999-0000"
                inputMode="numeric"
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-3.5 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-on-surface">
              {mode === 'perdido' ? 'Última localização' : 'Local onde foi encontrado'}
            </span>
            <div className="relative flex items-center">
              <MapPin
                className="w-4 h-4 absolute left-3.5 text-primary pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Rua, avenida ou ponto de referência"
                className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-on-surface">
              Descrição adicional
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                mode === 'perdido'
                  ? 'Comportamento, temperamento, se responde pelo nome...'
                  : 'Informe se o pet está abrigado com você ou apenas avistado no local...'
              }
              className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          {errorMsg ? (
            <p role="alert" className="text-xs font-medium text-error">
              {errorMsg}
            </p>
          ) : null}

          <button
            type="submit"
            className="w-full min-h-[48px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3.5 text-sm font-semibold shadow-sm mt-1 transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            {mode === 'perdido' ? 'Publicar animal perdido' : 'Cadastrar animal encontrado'}
          </button>
        </form>

        {/* Live Card Preview & Smart Matching Info */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/40 flex flex-col gap-3">
            <span className="text-xs font-semibold text-on-surface-variant">
              Pré-visualização do alerta
            </span>

            <div className="rounded-xl border border-outline-variant/40 overflow-hidden bg-surface">
              <div className="aspect-[4/3] bg-surface-container">
                <PetImage
                  src={imagePreview}
                  alt={name || 'Prévia do animal'}
                  species={species}
                  fallbackLabel={species}
                />
              </div>
              <div className="p-3.5 flex flex-col gap-1">
                <span
                  className={`text-xs font-semibold ${
                    mode === 'perdido' ? 'text-primary' : 'text-on-tertiary-container'
                  }`}
                >
                  {mode === 'perdido' ? 'Perdido' : 'Encontrado'} · {species}
                </span>
                <p className="font-title text-base font-semibold text-on-surface">
                  {name.trim() || (mode === 'perdido' ? 'Nome do animal' : `${species} encontrado`)}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {(breed.trim() || 'Raça não informada')} · {color.trim() || 'Cor a definir'}
                </p>
                <p className="text-xs text-on-surface-variant pt-1">
                  {neighborhood} · {size}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-tertiary-container/70 p-5 border border-azul-lavanda/60 flex items-start gap-3">
            <Sparkles
              className="w-5 h-5 text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-on-tertiary-container">
                Análise automática PetMatch
              </p>
              <p className="text-xs text-on-tertiary-container/90 leading-relaxed">
                Ao publicar, cruzamos espécie, cor, porte e região com os registros ativos no mapa
                para sugerir possíveis correspondências na hora.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
