import React from 'react';
import { mockSchematicsList } from '../data/mockData';
import type { SchematicListItem } from '../data/mockData';

interface SchematicsLandingProps {
  onSelectSchematic: (id: number) => void;
}

const SchematicsLanding: React.FC<SchematicsLandingProps> = ({ onSelectSchematic }) => {
  const getStatusBadgeClass = (status: SchematicListItem['status']) => {
    const baseClass = 'status-badge';
    const statusClass = `${baseClass}--${status}`;
    return `${baseClass} ${statusClass}`;
  };

  return (
    <div className="schematics-landing">
      <header className="landing-header">
        <h1 className="landing-header__title">Visual Schematics</h1>
        <p className="landing-header__subtitle">
          Campaign planning and scheduling dashboard
        </p>
      </header>

      <div className="schematics-table-container">
        <table className="schematics-table" role="table">
          <thead>
            <tr>
              <th>Visual Schematic Name</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Assignee</th>
              <th>Comments</th>
            </tr>
          </thead>
          <tbody>
            {mockSchematicsList.map((schematic) => (
              <tr
                key={schematic.id}
                className="schematics-table__row"
                onClick={() => onSelectSchematic(schematic.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSchematic(schematic.id);
                  }
                }}
                aria-label={`View details for ${schematic.name}`}
              >
                <td className="schematics-table__name">
                  <span className="schematic-id">{schematic.name}</span>
                </td>
                <td>
                  {schematic.startMonth} {schematic.startYear}
                </td>
                <td>
                  {schematic.endMonth} {schematic.endYear}
                </td>
                <td>
                  <span
                    className={getStatusBadgeClass(schematic.status)}
                    aria-label={`Status: ${schematic.status}`}
                  >
                    {schematic.status.charAt(0).toUpperCase() + schematic.status.slice(1)}
                  </span>
                </td>
                <td>
                  <div className="assignee">
                    <span className="assignee__avatar" aria-label={schematic.assignee.name}>
                      {schematic.assignee.avatar}
                    </span>
                    <span className="assignee__name">{schematic.assignee.name}</span>
                  </div>
                </td>
                <td>
                  {schematic.commentCount > 0 ? (
                    <span className="comment-count" aria-label={`${schematic.commentCount} comments`}>
                      💬 {schematic.commentCount}
                    </span>
                  ) : (
                    <span className="comment-count comment-count--empty" aria-label="No comments">
                      —
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SchematicsLanding;
