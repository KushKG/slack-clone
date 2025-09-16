# Polished Mockups - Slack Clone

## Design System

### Color Palette
- **Primary Blue**: #4A90E2 (Slack blue)
- **Secondary Blue**: #2E5BBA (Darker blue)
- **Success Green**: #7ED321
- **Warning Orange**: #F5A623
- **Error Red**: #D0021B
- **Background White**: #FFFFFF
- **Background Light**: #F8F9FA
- **Text Dark**: #2C3E50
- **Text Medium**: #7F8C8D
- **Text Light**: #BDC3C7
- **Border Light**: #E1E8ED

### Typography
- **Primary Font**: Inter, -apple-system, BlinkMacSystemFont, sans-serif
- **Headings**: 24px, 20px, 18px, 16px
- **Body Text**: 14px
- **Small Text**: 12px
- **Line Height**: 1.4

### Spacing
- **Small**: 8px
- **Medium**: 16px
- **Large**: 24px
- **Extra Large**: 32px

---

## 1. Landing Page Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │  🚀 Slack Clone                                        │   │
│  │                                                         │   │
│  │  Connect your team with real-time messaging            │   │
│  │                                                         │   │
│  │  ┌─────────────────┐  ┌─────────────────┐              │   │
│  │  │   Get Started   │  │   Sign In       │              │   │
│  │  │   (Primary)     │  │   (Secondary)   │              │   │
│  │  └─────────────────┘  └─────────────────┘              │   │
│  │                                                         │   │
│  │  Features:                                             │   │
│  │  • Real-time messaging                                 │   │
│  │  • Channels & Direct Messages                          │   │
│  │  • File sharing                                        │   │
│  │  • Typing indicators                                   │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 2. Registration Form Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back to Home                                                │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                                                         │   │
│  │  Create your account                                    │   │
│  │                                                         │   │
│  │  Username *                                             │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ Enter a unique username                             │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Email *                                                │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ your.email@example.com                              │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Password *                                             │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ •••••••••••••••••••••••••••••••••••••••••••••••••• │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Confirm Password *                                     │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ •••••••••••••••••••••••••••••••••••••••••••••••••• │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │                Create Account                       │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Already have an account? Sign in                       │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 3. Main App Interface Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌───────────────┐  ┌───────────────────────────────────────┐   │
│  │               │  │  # general                      ● ● ● │   │
│  │  🏢 Channels  │  │                                       │   │
│  │               │  │  ┌─────────────────────────────────┐ │   │
│  │  # general    │  │  │  👤 John Doe        2:30 PM    │ │   │
│  │  # random     │  │  │  Hey everyone! How's it going? │ │   │
│  │  # dev        │  │  │                                 │ │   │
│  │               │  │  │  👤 Sarah Smith     2:31 PM    │ │   │
│  │  💬 Direct    │  │  │  Great! Working on the new     │ │   │
│  │  Messages     │  │  │  feature. You?                 │ │   │
│  │               │  │  │                                 │ │   │
│  │  @ john       │  │  │  👤 Mike Wilson     2:32 PM    │ │   │
│  │  @ sarah      │  │  │  Same here! Almost done with   │ │   │
│  │  @ mike       │  │  │  the backend integration.      │ │   │
│  │               │  │  │                                 │ │   │
│  │  ➕ Add       │  │  │  👤 You             2:33 PM    │ │   │
│  │  Channel      │  │  │  Awesome! Can't wait to see   │ │   │
│  │               │  │  │  it in action.                │ │   │
│  │  ➕ Add DM    │  │  │                                 │ │   │
│  │               │  │  │  👤 John Doe is typing...      │ │   │
│  │  👤 Me        │  │  │                                 │ │   │
│  │  ⚙️ Settings  │  │  │  ┌─────────────────────────────┐ │ │   │
│  │               │  │  │  │                             │ │ │   │
│  │               │  │  │  │  Type a message...         │ │ │   │
│  │               │  │  │  │                             │ │ │   │
│  │               │  │  │  └─────────────────────────────┘ │ │   │
│  │               │  │  │                                 │ │   │
│  │               │  │  │  📎 🎉 [Send]                  │ │   │
│  │               │  │  └─────────────────────────────────┘ │   │
│  └───────────────┘  └───────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 4. Channel Chat Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌───────────────┐  ┌───────────────────────────────────────┐   │
│  │               │  │  # general                      ● ● ● │   │
│  │  🏢 Channels  │  │                                       │   │
│  │               │  │  ┌─────────────────────────────────┐ │   │
│  │  # general    │  │  │  👤 John Doe        2:30 PM    │ │   │
│  │  # random     │  │  │  Hey everyone! How's it going? │ │   │
│  │  # dev        │  │  │                                 │ │   │
│  │               │  │  │  👤 Sarah Smith     2:31 PM    │ │   │
│  │  💬 Direct    │  │  │  Great! Working on the new     │ │   │
│  │  Messages     │  │  │  feature. You?                 │ │   │
│  │               │  │  │                                 │ │   │
│  │  @ john       │  │  │  👤 Mike Wilson     2:32 PM    │ │   │
│  │  @ sarah      │  │  │  Same here! Almost done with   │ │   │
│  │  @ mike       │  │  │  the backend integration.      │ │   │
│  │               │  │  │                                 │ │   │
│  │  ➕ Add       │  │  │  👤 You             2:33 PM    │ │   │
│  │  Channel      │  │  │  Awesome! Can't wait to see   │ │   │
│  │               │  │  │  it in action.                │ │   │
│  │  ➕ Add DM    │  │  │                                 │ │   │
│  │               │  │  │  👤 John Doe is typing...      │ │   │
│  │  👤 Me        │  │  │                                 │ │   │
│  │  ⚙️ Settings  │  │  │  ┌─────────────────────────────┐ │ │   │
│  │               │  │  │  │                             │ │ │   │
│  │               │  │  │  │  Type a message...         │ │ │   │
│  │               │  │  │  │                             │ │ │   │
│  │               │  │  │  └─────────────────────────────┘ │ │   │
│  │               │  │  │                                 │ │   │
│  │               │  │  │  📎 🎉 [Send]                  │ │   │
│  │               │  │  └─────────────────────────────────┘ │   │
│  └───────────────┘  └───────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Direct Message Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌───────────────┐  ┌───────────────────────────────────────┐   │
│  │               │  │  @ John Doe                      ● ● ● │   │
│  │  🏢 Channels  │  │                                       │   │
│  │               │  │  ┌─────────────────────────────────┐ │   │
│  │  # general    │  │  │  👤 John Doe        10:15 AM   │ │   │
│  │  # random     │  │  │  Hey! How's the project going? │ │   │
│  │  # dev        │  │  │                                 │ │   │
│  │               │  │  │  👤 You             10:16 AM   │ │   │
│  │  💬 Direct    │  │  │  Pretty good! Just finished    │ │   │
│  │  Messages     │  │  │  the user authentication.      │ │   │
│  │               │  │  │                                 │ │   │
│  │  @ john       │  │  │  👤 John Doe        10:17 AM   │ │   │
│  │  @ sarah      │  │  │  Nice! I'm working on the     │ │   │
│  │  @ mike       │  │  │  real-time messaging now.      │ │   │
│  │               │  │  │                                 │ │   │
│  │  ➕ Add       │  │  │  👤 You             10:18 AM   │ │   │
│  │  Channel      │  │  │  That's the tricky part!       │ │   │
│  │               │  │  │  Let me know if you need help.  │ │   │
│  │  ➕ Add DM    │  │  │                                 │ │   │
│  │               │  │  │  👤 John Doe is typing...      │ │   │
│  │  👤 Me        │  │  │                                 │ │   │
│  │  ⚙️ Settings  │  │  │  ┌─────────────────────────────┐ │ │   │
│  │               │  │  │  │                             │ │ │   │
│  │               │  │  │  │  Type a message...         │ │ │   │
│  │               │  │  │  │                             │ │ │   │
│  │               │  │  │  └─────────────────────────────┘ │ │   │
│  │               │  │  │                                 │ │   │
│  │               │  │  │  📎 🎉 [Send]                  │ │   │
│  │               │  │  └─────────────────────────────────┘ │   │
│  └───────────────┘  └───────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 6. File Sharing Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌───────────────┐  ┌───────────────────────────────────────┐   │
│  │               │  │  # general                      ● ● ● │   │
│  │  🏢 Channels  │  │                                       │   │
│  │               │  │  ┌─────────────────────────────────┐ │   │
│  │  # general    │  │  │  👤 John Doe        2:30 PM    │ │   │
│  │  # random     │  │  │  Hey everyone! How's it going? │ │   │
│  │  # dev        │  │  │                                 │ │   │
│  │               │  │  │  👤 Sarah Smith     2:31 PM    │ │   │
│  │  💬 Direct    │  │  │  📄 project-spec.pdf          │ │   │
│  │  Messages     │  │  │  Here's the latest spec        │ │   │
│  │               │  │  │  📊 2.3 MB • Download          │ │   │
│  │  @ john       │  │  │                                 │ │   │
│  │  @ sarah      │  │  │  👤 Mike Wilson     2:32 PM    │ │   │
│  │  @ mike       │  │  │  📷 screenshot.png             │ │   │
│  │               │  │  │  Check out this UI mockup!     │ │   │
│  │  ➕ Add       │  │  │  ┌─────────────────────────────┐ │ │   │
│  │  Channel      │  │  │  │                             │ │ │   │
│  │               │  │  │  │  Type a message...         │ │ │   │
│  │  ➕ Add DM    │  │  │  │                             │ │ │   │
│  │               │  │  │  └─────────────────────────────┘ │ │   │
│  │  👤 Me        │  │  │                                 │ │   │
│  │  ⚙️ Settings  │  │  │  📎 🎉 [Send]                  │ │   │
│  │               │  │  └─────────────────────────────────┘ │   │
│  └───────────────┘  └───────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 7. Mobile Interface Mockup

```
┌─────────────────────────────────────────┐
│  ☰  # general                    ● ● ●  │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────────┐ │
│  │  👤 John Doe        2:30 PM        │ │
│  │  Hey everyone! How's it going?    │ │
│  │                                     │ │
│  │  👤 Sarah Smith     2:31 PM        │ │
│  │  Great! Working on the new         │ │
│  │  feature. You?                     │ │
│  │                                     │ │
│  │  👤 Mike Wilson     2:32 PM        │ │
│  │  Same here! Almost done with       │ │
│  │  the backend integration.          │ │
│  │                                     │ │
│  │  👤 You             2:33 PM        │ │
│  │  Awesome! Can't wait to see        │ │
│  │  it in action.                     │ │
│  │                                     │ │
│  │  👤 John Doe is typing...          │ │
│  └─────────────────────────────────────┘ │
│                                         │
│  ┌─────────────────────────────────────┐ │
│  │                                     │ │
│  │  Type a message...                  │ │
│  │                                     │ │
│  └─────────────────────────────────────┘ │
│                                         │
│  📎 🎉 [Send]                          │
└─────────────────────────────────────────┘
```

## 8. Create Channel Modal Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ✕                Create Channel                        │   │
│  │                                                         │   │
│  │  Channel Name *                                         │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ project-updates                                    │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Channel Description (optional)                         │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ Updates and progress on the main project            │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Privacy                                                │   │
│  │  ○ Public - Anyone can join                            │   │
│  │  ● Private - Only invited members                       │   │
│  │                                                         │   │
│  │  ┌─────────────┐  ┌─────────────┐                      │   │
│  │  │   Cancel    │  │   Create    │                      │   │
│  │  └─────────────┘  └─────────────┘                      │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 9. User Profile Modal Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ✕                User Profile                          │   │
│  │                                                         │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │                                                     │ │   │
│  │  │              👤                                     │ │   │
│  │  │                                                     │ │   │
│  │  │            [Change Avatar]                          │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Username                                               │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ john_doe                                            │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Email                                                  │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ john.doe@example.com                                │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  Status                                                 │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │ Available                                           │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                         │   │
│  │  ┌─────────────┐  ┌─────────────┐                      │   │
│  │  │   Cancel    │  │    Save     │                      │   │
│  │  └─────────────┘  └─────────────┘                      │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 10. Notification Settings Mockup

```
┌─────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ✕              Notification Settings                   │   │
│  │                                                         │   │
│  │  Browser Notifications                                  │   │
│  │  ● Enable notifications                                 │   │
│  │  ○ Disable notifications                                │   │
│  │                                                         │   │
│  │  Sound Notifications                                    │   │
│  │  ● Enable sound                                         │   │
│  │  ○ Disable sound                                        │   │
│  │                                                         │   │
│  │  Notification Types                                     │   │
│  │  ☑ Direct messages                                     │   │
│  │  ☑ Mentions (@username)                                │   │
│  │  ☐ Channel messages                                    │   │
│  │  ☐ File uploads                                        │   │
│  │                                                         │   │
│  │  Quiet Hours                                            │   │
│  │  ☐ Enable quiet hours                                   │   │
│  │  From: [10:00 PM] To: [8:00 AM]                        │   │
│  │                                                         │   │
│  │  ┌─────────────┐  ┌─────────────┐                      │   │
│  │  │   Cancel    │  │    Save     │                      │   │
│  │  └─────────────┘  └─────────────┘                      │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Visual Design Notes

### Key Design Principles
1. **Clean & Minimal**: Focus on content, reduce visual clutter
2. **Consistent Spacing**: Use 8px grid system throughout
3. **Clear Hierarchy**: Typography and color create clear information hierarchy
4. **Accessible**: High contrast ratios, readable fonts, keyboard navigation
5. **Responsive**: Works seamlessly across desktop, tablet, and mobile

### Interactive Elements
- **Buttons**: Rounded corners (4px), hover states, disabled states
- **Input Fields**: Clear focus states, validation feedback
- **Avatars**: Circular, fallback to initials if no image
- **Messages**: Subtle shadows, clear sender identification
- **Sidebar**: Collapsible on mobile, persistent on desktop

### Animation Guidelines
- **Micro-interactions**: Subtle hover effects, button press feedback
- **Transitions**: Smooth 200ms transitions for state changes
- **Loading States**: Skeleton screens, progress indicators
- **Typing Indicators**: Smooth fade in/out animations
