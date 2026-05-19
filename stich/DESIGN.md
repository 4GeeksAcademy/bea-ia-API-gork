---
name: Cognitive Minimalist
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464553'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777584'
  outline-variant: '#c8c4d5'
  surface-tint: '#544fc0'
  primary: '#1f108e'
  on-primary: '#ffffff'
  primary-container: '#3730a3'
  on-primary-container: '#a9a7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fc'
  on-secondary-container: '#57657a'
  tertiary: '#511c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#752c00'
  on-tertiary-container: '#fe9562'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3b35a7'
  secondary-fixed: '#d5e3fc'
  secondary-fixed-dim: '#b9c7df'
  on-secondary-fixed: '#0d1c2e'
  on-secondary-fixed-variant: '#3a485b'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb694'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7a3003'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  bubble-padding-x: 16px
  bubble-padding-y: 12px
  max-content-width: 100%
---

## Brand & Style

The design system is centered on a **high-utility Minimalism** aesthetic tailored for a mobile-first AI experience. It targets a professional audience that values clarity, speed, and precision. The emotional response should be one of "calm intelligence"—where the interface recedes to let the conversation and data take center stage.

The style utilizes heavy whitespace and a restricted color palette to reduce cognitive load. Interaction design is informed by **Modern Corporate** principles, using subtle transitions and a clear visual hierarchy. Despite the minimalist core, the use of deep indigo provides a sense of technological depth and reliability, distinguishing it from generic chat applications.

## Colors

The palette is anchored by **Deep Indigo** (#3730A3), representing the authority and "brain" of the AI. **Slate** (#475569) is used for secondary text and iconography to maintain a professional, grounded feel without the harshness of pure black.

- **Primary:** Used for the user's chat bubbles and primary action buttons.
- **Secondary/Neutral:** A series of cool grays and slates define the AI's presence and the application background.
- **Data Visualization:** A brighter indigo and soft slate are reserved for token statistics and performance graphs, ensuring legibility against both white and light gray surfaces.
- **Chat Bubbles:** The user bubble uses white text on a deep indigo background; the AI bubble uses slate text on a very light gray background to create a clear "give-and-take" visual rhythm.

## Typography

This design system utilizes **Inter** for all UI and prose elements to ensure maximum legibility and a systematic, utilitarian feel. A secondary monospaced font, **JetBrains Mono**, is introduced specifically for token counts and technical data visualization to reinforce the "tech" nature of the application.

- **Headlines:** Use tighter letter spacing and semi-bold weights to create a strong anchor for screen titles.
- **Body:** Standardized at 16px for primary chat messages to ensure readability on mobile devices at arm's length.
- **Labels:** Used for timestamps and metadata (like token usage), set in medium weight for clarity at small sizes.

## Layout & Spacing

The layout follows a **fluid grid** model optimized for narrow viewports. On mobile, a standard 16px outer margin is maintained.

- **Messaging Rhythm:** Chat bubbles are separated by 8px within a cluster (same sender) and 16px between different senders.
- **Vertical Flow:** The interface uses a bottom-up priority, where the input field is the primary anchor.
- **Data Visualization:** Statistics panels use a card-based layout with 12px internal padding (sm) to keep the data dense but readable.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** and subtle **Ambient Shadows**. 

- **Level 0 (Background):** Pure White (#FFFFFF) or Neutral Gray (#F8FAFC).
- **Level 1 (Chat Bubbles/Cards):** The AI bubbles and data cards sit on Level 1. They use a very soft, diffused shadow (0px 4px 12px rgba(0,0,0,0.03)) to separate them from the background without creating a "floating" effect.
- **Level 2 (Input Field):** The message input bar is fixed to the bottom and uses a slightly stronger shadow (0px -2px 10px rgba(0,0,0,0.05)) to indicate it sits above the scrolling content.
- **Interactive States:** Buttons use a subtle "press" effect where the shadow is removed and the element scales slightly (0.98x).

## Shapes

The shape language is defined by large, friendly radii that contrast with the professional color palette. 

- **Primary Radius:** Components like cards and input fields use a **rounded-xl** (1.5rem) setting.
- **Chat Bubbles:** Bubbles use a specific `2xl` logic (1.5rem). To assist with directional flow, the corner of the bubble pointing toward the sender's side (bottom-right for user, bottom-left for AI) is slightly reduced to 0.5rem, creating a subtle "tail" effect.
- **Data Viz:** Small charts and bars use a fully rounded (pill) cap to maintain the soft aesthetic.

## Components

### Chat Bubbles
- **User Bubble:** Background: `primary_color_hex`. Text: White. Alignment: Right.
- **AI Bubble:** Background: `chat_bubble_ai`. Text: `secondary_color_hex`. Alignment: Left. Border: 1px solid #E2E8F0.

### Input Field
- A pill-shaped container with a subtle 1px border. The "Send" button is a circular icon button nested within the container, using the primary indigo color.

### Data Visualization Cards
- **Token Usage:** A card featuring a small progress ring or bar. Use `data_viz_primary` for the "used" value and `data_viz_secondary` for the "remaining" value.
- **Statistics Labels:** Use `mono-sm` typography for numerical values to ensure character alignment.

### Buttons & Chips
- **Action Chips:** Small, pill-shaped outlines used for suggested prompts. 1px border using `secondary_color_hex` at 20% opacity.
- **Primary Button:** Full width with `rounded-xl` corners and `display-sm` typography for high-priority onboarding actions.