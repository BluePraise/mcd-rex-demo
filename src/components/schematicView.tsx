import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockSchematic } from '../data/mockData';
import { getCampaignStatus, formatDateShort, getStatusColor } from '../utils/dateHelpers';
import CommentsList from './comments/CommentsList';
import { useComments } from '../hooks/useComments';
import type { Place, RotationBox } from '../types';

const SchematicView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlace, setSelectedPlace] = useState<{ touchpointId: number; placeId: number } | null>(null);
  const touchpoint = mockSchematic.touchpoints[0];

  // Get comments for the selected context
  const { comments, createComment, updateComment, deleteComment, commentCount } = useComments(
    mockSchematic.id,
    selectedPlace?.touchpointId,
    selectedPlace?.placeId
  );

  const renderRotationBox = (box: RotationBox, place: Place) => {
    if (!box.placementTemplateDate) {
      return (
        <div className="rotation-box rotation-box--empty" key={box.id}>
          <span className="rotation-box__empty-label">Empty Slot</span>
        </div>
      );
    }

    const { placementTemplateDate } = box;
    const campaign = placementTemplateDate.campaigns[0];
    const status = getCampaignStatus(campaign);
    const statusColor = getStatusColor(status);

    return (
      <div
        className="rotation-box rotation-box--filled"
        key={box.id}
        style={{ borderLeftColor: statusColor }}
        onClick={() => setSelectedPlace({ touchpointId: touchpoint.id, placeId: place.id })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            setSelectedPlace({ touchpointId: touchpoint.id, placeId: place.id });
          }
        }}
        aria-label={`View comments for ${campaign.name} at ${place.placeName}`}
      >
        <div className="rotation-box__header">
          <h4 className="rotation-box__campaign-name">{campaign.name}</h4>
          <span
            className={`rotation-box__status rotation-box__status--${status}`}
            aria-label={`Campaign status: ${status}`}
          >
            {status}
          </span>
        </div>
        <div className="rotation-box__dates">
          <time dateTime={campaign.goLiveDate}>
            {formatDateShort(campaign.goLiveDate)}
          </time>
          <span aria-hidden="true"> → </span>
          <time dateTime={campaign.exitDate}>
            {formatDateShort(campaign.exitDate)}
          </time>
        </div>
        <div className="rotation-box__category">
          <span
            className="category-badge"
            style={{ backgroundColor: campaign.category.color }}
          >
            {campaign.category.name}
          </span>
        </div>
      </div>
    );
  };

  const renderPlace = (place: Place) => {
    const hasSubPlaces = place.subPlaces.length > 0;

    return (
      <section className="place" key={place.id}>
        <header className="place__header">
          <h3 className="place__name">{place.placeName}</h3>
          {place.isPrint && (
            <span className="place__badge place__badge--print" aria-label="Print placement">
              Print
            </span>
          )}
        </header>

        {hasSubPlaces ? (
          <div className="place__subplaces">
            {place.subPlaces.map(subPlace => (
              <div className="subplace" key={subPlace.id}>
                <h4 className="subplace__name">{subPlace.subPlaceName}</h4>
                <div className="rotation-boxes">
                  {subPlace.rotationBoxes.map(box => renderRotationBox(box, place))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rotation-boxes">
            {place.rotationBoxes.map(box => renderRotationBox(box, place))}
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="schematic-view">
      <header className="schematic-header">
        <div className="schematic-header__content">
          <div className="schematic-header__title-wrapper">
            <button
              className="back-button"
              onClick={() => navigate('/')}
              aria-label="Back to schematics list"
            >
              ← Back
            </button>
            <h1 className="schematic-header__title">
              Campaign Schematic: {mockSchematic.month} {mockSchematic.year}
            </h1>
          </div>
          <div className="schematic-header__meta">
            <span className="schematic-header__daypart">{mockSchematic.daypart}</span>
            <span className="schematic-header__status schematic-header__status--draft">
              {mockSchematic.status}
            </span>
            <span className="schematic-header__comments" aria-label={`${commentCount} comments`}>
              💬 {commentCount} {commentCount === 1 ? 'Comment' : 'Comments'}
            </span>
          </div>
        </div>
      </header>

      <div className="schematic-content">
        <aside className="schematic-sidebar">
          <nav className="touchpoint-nav" aria-label="Campaign touchpoints">
            <h2 className="touchpoint-nav__title">Touchpoints</h2>
            <ul className="touchpoint-nav__list">
              <li className="touchpoint-nav__item touchpoint-nav__item--active">
                <button
                  type="button"
                  className="touchpoint-nav__button"
                  aria-current="page"
                >
                  {touchpoint.touchpointName}
                </button>
              </li>
            </ul>
          </nav>

          <div className="info-panel">
            <h3 className="info-panel__title">About This Demo</h3>
            <p className="info-panel__text">
              This demo showcases a simplified version of the McDonald's REx campaign planning system,
              focusing on the comments feature.
            </p>
            <ul className="info-panel__features">
              <li>✓ Create threaded comments</li>
              <li>✓ Edit existing comments</li>
              <li>✓ Delete comments</li>
              <li>✓ Context-aware filtering</li>
            </ul>
          </div>
        </aside>

        <main className="schematic-main">
          <article className="touchpoint-section">
            <header className="touchpoint-section__header">
              <h2 className="touchpoint-section__title">{touchpoint.touchpointName}</h2>
              <p className="touchpoint-section__description">
                Click on any campaign placement to view and add comments
              </p>
            </header>

            <div className="places-grid">
              {touchpoint.places.map(place => renderPlace(place))}
            </div>
          </article>

          <aside className="comments-panel">
            <CommentsList
              comments={comments}
              onCreateComment={createComment}
              onUpdateComment={updateComment}
              onDeleteComment={deleteComment}
              context={selectedPlace ? {
                touchpointName: touchpoint.touchpointName,
                placeName: touchpoint.places.find(p => p.id === selectedPlace.placeId)?.placeName
              } : undefined}
            />
          </aside>
        </main>
      </div>
    </div>
  );
};

export default SchematicView;