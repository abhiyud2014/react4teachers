import React from 'react';
import { Segment } from '../types/curriculum';
import { CodePreviewLab } from './CodePreviewLab';
import {
  ChecklistLab,
  FileTreeLab,
  ResponsiveLab,
  RouterApiLab,
  StylingCompareLab,
  VsCodeExtensionsLab,
  WebsiteBuilderLab,
} from './SpecializedLabs';
import { TerminalLab } from './TerminalLab';

interface InteractiveStageProps {
  segment: Segment;
  onJumpToPart: (partId: string) => void;
}

export const InteractiveStage: React.FC<InteractiveStageProps> = ({
  segment,
  onJumpToPart,
}) => {
  switch (segment.labMode) {
    case 'terminal':
      return segment.terminalSteps ? (
        <TerminalLab
          steps={segment.terminalSteps}
          shellHint={segment.shellHint}
          segmentId={segment.id}
        />
      ) : null;

    case 'code-preview':
      return segment.codeSnippet ? (
        <CodePreviewLab snippet={segment.codeSnippet} segmentId={segment.id} />
      ) : null;

    case 'vscode':
      return <VsCodeExtensionsLab />;

    case 'file-tree':
      return segment.fileTree ? <FileTreeLab tree={segment.fileTree} /> : null;

    case 'website-builder':
      return <WebsiteBuilderLab defaultStep={segment.websiteBuilderDefaultStep} />;

    case 'responsive':
      return <ResponsiveLab />;

    case 'styling-compare':
      return <StylingCompareLab />;

    case 'router-api':
      return <RouterApiLab variant={segment.routerApiVariant || 'router'} />;

    case 'roadmap':
    case 'checklist':
      return (
        <ChecklistLab
          variant={segment.checklistVariant || 'roadmap'}
          onJumpToPart={onJumpToPart}
        />
      );

    default:
      return null;
  }
};
