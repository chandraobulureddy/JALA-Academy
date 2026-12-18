import {
  Home, Users, LayoutGrid, Settings, PanelsTopLeft, List, WandSparkles,
  ChevronDown, Image, SlidersHorizontal, Lightbulb, MessageSquare,
  Link as LinkIcon, Code2, Monitor, LogOut, UserRound
} from 'lucide-react';

export const moreItems = [
  { label: 'Multiple Tabs', icon: PanelsTopLeft, description: 'Explore content organized into multiple tabs.' },
  { label: 'Menu', icon: List, description: 'A demonstration of menu navigation and nested options.' },
  { label: 'Autocomplete', icon: WandSparkles, description: 'Type in the box to see suggested options.' },
  { label: 'Collapsible Content', icon: ChevronDown, description: 'Expand and collapse sections of information.' },
  { label: 'Images', icon: Image, description: 'A simple image gallery demonstration.' },
  { label: 'Slider', icon: SlidersHorizontal, description: 'Move the slider to change its value.' },
  { label: 'Tooltips', icon: Lightbulb, description: 'Hover over the information icon to view a tooltip.' },
  { label: 'Popups', icon: MessageSquare, description: 'Open a popup dialog using the button below.' },
  { label: 'Links', icon: LinkIcon, description: 'Useful links and navigation examples.' },
  { label: 'CSS Properties', icon: Code2, description: 'Examples of common CSS properties.' },
  { label: 'iFrames', icon: Monitor, description: 'An example embedded content panel.' }
];

export const mainItems = [
  { label: 'Home', icon: Home },
  { label: 'Employee', icon: Users }
];