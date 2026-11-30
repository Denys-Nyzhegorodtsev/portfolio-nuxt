// Types
import type { FrameworkId } from '~/app.config';

export interface FrameworkOptionProps {
  /** Picks the logo */
  id: FrameworkId;
  label: string;
  /** This build */
  active?: boolean;
  /** Where the other build lives; this build has no link */
  href?: string;
  title?: string;
}
