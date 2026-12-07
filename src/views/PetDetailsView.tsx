import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { PetImage } from '../components/PetImage';
import { PetOccurrence, UserProfile } from '../types/pet';
import { formatDateBR, formatDistance } from '../utils/matching';

interface PetDetailsViewProps {
  pet: PetOccurrence;
  user: UserProfile;
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: (petId: string) => void;
  onViewOnMap: (petId: string) => void;
  onMarkReunited: (petId: string) => void;
  onSendMessage: (petId: string, senderName: string, senderPhone: string, message: string) => void;
  onShare: (pet: PetOccurrence) => void;
}

export const PetDetailsView: React.FC<PetDetailsViewProps> = ({
  pet,
  user,
  isFavorite,
  onBack,
  onToggleFavorite,
  onViewOnMap,
  onMarkReunited,
  onSendMessage,
  onShare,
}) => {
  const [showContactModal, setShowContactModal] = useState(false);
  const [senderName, setSenderName] = useState(user.name);
  const [senderPhone, setSenderPhone] = useState('(11) 98765-4321');
  const [messageText, setMessageText] = useState(
    `Olá ${pet.contactName.split(' ')[0]}! Vi o registro de ${pet.name} no PetMatch e gostaria de conversar.`,
  );

  const isLost = pet.status === 'perdido';
  const isReunited = pet.status === 'reencontrado';
  const isOwner = pet.ownerId === user.id;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    onSendMessage(pet.id, senderName.trim() || user.name, senderPhone.trim(), messageText.trim());
    setShowContactModal(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Contextual Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-surface-container-lowest border border-outline-variant/60 px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShare(pet)}
            aria-label="Compartilhar ocorrência"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface hover:bg-surface-container transition-colors"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(pet.id)}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar animal'}
            aria-pressed={isFavorite}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant/60 text-primary hover:bg-surface-container transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isFavorite ? 'fill-primary text-primary' : 'text-on-surface-variant'}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Main 2-column Responsive Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Hero Image */}
        <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/40 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
          <PetImage
            src={pet.imageUrl}
            alt={`${pet.name}, ${pet.breed}`}
            species={pet.species}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Structured Details & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="rounded-2xl bg-surface-container-lowest p-5 sm:p-6 border border-outline-variant/40 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span
                  className={`text-xs font-semibold ${
                    isReunited
                      ? 'text-success'
                      : isLost
                        ? 'text-primary'
                        : 'text-on-tertiary-container'
                  }`}
                >
                  {isReunited
                    ? 'Reencontrado com a família'
                    : isLost
                      ? 'Alerta de animal perdido'
                      : 'Animal encontrado na região'}
                </span>
                <h1 className="font-display text-3xl text-on-surface">{pet.name}</h1>
                <p className="text-sm text-on-surface-variant flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>
                    {pet.address} ·{' '}
                    <span className="font-mono tabular-nums">
                      ~{formatDistance(pet.distanceMeters)}
                    </span>
                  </span>
                </p>
              </div>
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-outline-variant/40">
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-xs text-on-surface-variant block">Espécie</span>
                <span className="text-sm font-semibold text-on-surface">{pet.species}</span>
              </div>
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-xs text-on-surface-variant block">Raça</span>
                <span className="text-sm font-semibold text-on-surface">{pet.breed}</span>
              </div>
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-xs text-on-surface-variant block">Cor</span>
                <span className="text-sm font-semibold text-on-surface">{pet.color}</span>
              </div>
              <div className="rounded-xl bg-surface p-3.5">
                <span className="text-xs text-on-surface-variant block">Porte</span>
                <span className="text-sm font-semibold text-on-surface">{pet.size}</span>
              </div>
            </div>

            {/* Date & Map Link */}
            <div className="rounded-xl bg-surface p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs text-on-surface-variant block">
                    Data da ocorrência
                  </span>
                  <span className="text-sm font-semibold text-on-surface tabular-nums">
                    {formatDateBR(pet.dateISO)} às {pet.timeLabel}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onViewOnMap(pet.id)}
                className="text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0 min-h-[40px]"
              >
                Ver no mapa
              </button>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5 pt-1">
              <h2 className="font-title text-base font-semibold text-on-surface">
                Descrição e características
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed text-pretty">
                {pet.description}
              </p>
              {pet.features ? (
                <p className="text-xs text-on-surface-variant pt-1">
                  Destaques: {pet.features}
                </p>
              ) : null}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col gap-3">
            {!isReunited ? (
              <button
                type="button"
                onClick={() => setShowContactModal(true)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3.5 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Entrar em contato com o responsável</span>
              </button>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onShare(pet)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-primary border border-outline-variant px-5 py-3 text-sm font-semibold transition-colors hover:bg-primary-container/30"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Compartilhar ocorrência</span>
              </button>

              {isOwner && !isReunited ? (
                <button
                  type="button"
                  onClick={() => onMarkReunited(pet.id)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-success-container text-on-success-container px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Marcar como reencontrado</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onViewOnMap(pet.id)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant px-5 py-3 text-sm font-semibold transition-colors hover:bg-surface-container"
                >
                  <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Localização aproximada</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Responsible Modal */}
      {showContactModal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
          className="fixed inset-0 z-50 bg-on-surface/45 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-surface-container-lowest p-6 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2
                  id="contact-dialog-title"
                  className="font-headline text-xl text-on-surface"
                >
                  Contatar {pet.contactName}
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Telefone informado: {pet.contactPhone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                aria-label="Fechar janela de contato"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-surface-container text-on-surface-variant"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSend} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">Seu nome</span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="rounded-lg bg-surface border border-outline-variant px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">
                    Seu WhatsApp / Telefone
                  </span>
                  <input
                    type="tel"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    className="rounded-lg bg-surface border border-outline-variant px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-on-surface">Mensagem</span>
                <textarea
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="rounded-lg bg-surface border border-outline-variant px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              <div className="flex justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowContactModal(false)}
                  className="min-h-[44px] px-5 rounded-full border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:opacity-90"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar mensagem</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};
