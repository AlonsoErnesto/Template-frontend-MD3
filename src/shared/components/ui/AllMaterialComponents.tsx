/* eslint-disable max-lines */
'use client';

import {
  Badge,
  Button,
  Card,
  CatalogCard,
  Checkbox,
  Chips,
  CircularProgress,
  DatePicker,
  Dialog,
  Divider,
  ExtendedFab,
  Fab,
  FabMenu,
  FabMenuItem,
  Icon,
  IconButton,
  LinearProgress,
  List,
  Menu,
  NavigationBar,
  NavigationDrawer,
  NavigationRail,
  PrimaryTab,
  Radio,
  SecondaryTab,
  Section,
  SegmentedButton,
  SegmentedButtonSet,
  Select,
  Slider,
  SplitButton,
  Switch,
  Tabs,
  TextField,
  TimePicker,
} from '@/shared/components/ui';
import { useState } from 'react';

/* Note: BrandedFab is exported from Fab.tsx but maybe not from index.ts. Let's check index.ts in the next step if needed.
Actually index.ts exports buttons which exports Fab.tsx. */

// eslint-disable-next-line max-lines-per-function
export default function AllMaterialComponents() {
  const [activeTab, setActiveTab] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="catalog-container">
      {/* HEADER */}
      <header className="catalog-header">
        <div className="catalog-header-content">
          <h1 className="catalog-title">Material Design 3</h1>
          <p className="catalog-subtitle">
            Complete high-fidelity component catalog. Built with modern React and MD3 Web.
          </p>
        </div>
      </header>

      {/* ACTIONS SECTION */}
      <Section title="Actions & Buttons ">
        <CatalogCard title="Common Buttons">
          <div className="flex-wrap-center" style={{ gap: '16px' }}>
            <Button variant="filled">Filled</Button>
            <Button variant="tonal">Tonal</Button>
            <Button variant="elevated">Elevated</Button>
            <Button variant="outlined">Outlined</Button>
            <Button variant="text">Text</Button>
          </div>
        </CatalogCard>

        <CatalogCard title="Floating Action Buttons">
          <div className="flex-wrap-center" style={{ gap: '24px' }}>
            <Fab variant="primary">
              <Icon slot="icon">add</Icon>
            </Fab>
            <Fab variant="secondary" size="small">
              <Icon slot="icon">edit</Icon>
            </Fab>
            <Fab variant="tertiary" size="large">
              <Icon slot="icon">palette</Icon>
            </Fab>
            <ExtendedFab label="Create New">
              <Icon slot="icon">add</Icon>
            </ExtendedFab>
            {/* Added Branded FAB */}
            <Fab
              style={
                {
                  '--md-fab-container-color': 'var(--md-sys-color-primary-container)',
                } as React.CSSProperties
              }
            >
              <Icon
                slot="icon"
                style={{ color: 'var(--md-sys-color-on-primary-container)' } as React.CSSProperties}
              >
                auto_awesome
              </Icon>
            </Fab>
          </div>
        </CatalogCard>

        <CatalogCard title="Icon Buttons & Split">
          <div className="flex-wrap-center" style={{ gap: '16px' }}>
            <IconButton>
              <Icon>favorite</Icon>
            </IconButton>
            <IconButton>
              <Icon>share</Icon>
            </IconButton>
            <IconButton>
              <Icon>settings</Icon>
            </IconButton>
            <SplitButton
              onMainClick={() => {
                /* SplitButton demo click */
              }}
              variant="filled"
            >
              Split Option
            </SplitButton>
          </div>
        </CatalogCard>

        <CatalogCard title="Segmented Buttons">
          <div className="flex-wrap-center">
            <SegmentedButtonSet>
              <SegmentedButton label="Day" />
              <SegmentedButton label="Week" selected />
              <SegmentedButton label="Month" />
            </SegmentedButtonSet>
          </div>
        </CatalogCard>

        <CatalogCard
          title="Fab Speed Dial"
          style={
            {
              minHeight: '400px',
              display: 'flex',
              alignItems: 'center',
            } as React.CSSProperties
          }
        >
          <div className="flex-wrap-center" style={{ paddingBottom: '2rem' }}>
            <FabMenu icon="share" variant="tertiary">
              <FabMenuItem icon="mail" label="Email" />
              <FabMenuItem icon="chat" label="Chat" />
              <FabMenuItem icon="call" label="Call" />
            </FabMenu>
          </div>
        </CatalogCard>
      </Section>

      {/* DATA DISPLAY & FEEDBACK */}
      <Section title="Communication & Data Display">
        <CatalogCard title="Progress Indicators">
          <div className="flex-col-centered">
            <LinearProgress value={0.7} />
            <LinearProgress indeterminate />
            <div className="flex-wrap-center" style={{ gap: '2rem' }}>
              <CircularProgress value={0.4} />
              <CircularProgress indeterminate />
            </div>
          </div>
        </CatalogCard>

        {/* <CatalogCard title="Expressive Loading">
          <div className="flex-wrap-center">
            <LoadingIndicator size="large" variant="primary" />
          </div>
        </CatalogCard> */}

        <CatalogCard title="Badges & Icons">
          <div className="flex-wrap-center" style={{ gap: '2rem' }}>
            <div className="badge-wrapper">
              <Icon style={{ fontSize: '2rem' }}>notifications</Icon>
              <Badge count="99+" />
            </div>
            <div className="badge-wrapper">
              <Icon style={{ fontSize: '1.75rem' }}>mail</Icon>
              <div className="badge-dot" /> {/* Dot variant */}
            </div>
            <Icon>verified</Icon>
            <Icon>bolt</Icon>
          </div>
        </CatalogCard>

        <CatalogCard title="List Patterns">
          <div className="list-container-surface">
            <List>
              <div className="list-item-flex">
                <Icon>folder</Icon>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>Photos</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Jan 9, 2024</div>
                </div>
                <IconButton>
                  <Icon>more_vert</Icon>
                </IconButton>
              </div>
              <Divider />
              <div className="list-item-flex">
                <Icon>work</Icon>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>Work Docs</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Jan 7, 2024</div>
                </div>
                <IconButton>
                  <Icon>more_vert</Icon>
                </IconButton>
              </div>
            </List>
          </div>
        </CatalogCard>
      </Section>

      {/* INPUTS & SELECTION */}
      <Section title="Inputs & Selection">
        <CatalogCard title="Selection Controls">
          <div className="flex-col-gap-3">
            <label className="field-label">
              <Checkbox checked /> <span>Accept Terms</span>
            </label>
            <label className="field-label">
              <Radio name="opt" checked /> <span>Option A</span>
            </label>
            <label className="field-label">
              <Switch selected /> <span>System Active</span>
            </label>
            <Slider value={45} labeled ticks />
          </div>
        </CatalogCard>

        <CatalogCard title="Chips & Variants">
          <div className="flex-wrap-center" style={{ gap: '12px' }}>
            <Chips label="Infrastructure" variant="assist" />
            <Chips label="Active" variant="filter" selected />
            <Chips label="Pending" variant="suggestion" />
            <Chips label="User.tag" variant="input" removable />
          </div>
        </CatalogCard>

        <CatalogCard title="Text Fields & Select">
          <div className="flex-col-gap-3" style={{ maxWidth: '400px' }}>
            <TextField label="Username" variant="outlined" placeholder="john_doe" />
            <TextField label="Password" variant="filled" type="password" />
            <Select
              label="Environment"
              options={[
                { label: 'Production', value: 'prod' },
                { label: 'Staging', value: 'stage' },
                { label: 'Development', value: 'dev' },
              ]}
            />
          </div>
        </CatalogCard>

        <CatalogCard title="Date & Time Pickers">
          <div className="picker-demo-container">
            <DatePicker label="Pick a Date" />
          </div>
        </CatalogCard>
        <CatalogCard title="Date & Time Pickers">
          <div className="picker-demo-container">
            <TimePicker label="Pick a Time" />
          </div>
        </CatalogCard>
      </Section>

      {/* NAVIGATION & SURFACES */}
      <Section title="Navigation & Surfaces">
        <CatalogCard title="Cards & Containers">
          <div className="flex-wrap-center" style={{ gap: '20px' }}>
            <Card variant="elevated" style={{ width: '140px', height: '100px' }}>
              Elevated
            </Card>
            <Card variant="filled" style={{ width: '140px', height: '100px' }}>
              Filled
            </Card>
            <Card variant="outlined" style={{ width: '140px', height: '100px' }}>
              Outlined
            </Card>
          </div>
        </CatalogCard>

        <CatalogCard title="Tabs">
          <div style={{ width: '100%' }}>
            <Tabs>
              <PrimaryTab selected>Overview</PrimaryTab>
              <PrimaryTab>Specs</PrimaryTab>
              <PrimaryTab>Guides</PrimaryTab>
            </Tabs>
            <div style={{ marginTop: '16px' }}>
              <Tabs>
                <SecondaryTab selected>Metric</SecondaryTab>
                <SecondaryTab>Imperial</SecondaryTab>
              </Tabs>
            </div>
          </div>
        </CatalogCard>

        <div className="catalog-grid-full">
          <Section title="Navigation Showcase">
            <CatalogCard title="Navigation Bar (Full Width)" className="catalog-grid-full">
              <div className="navigation-bar-full-width">
                <NavigationBar
                  activeIndex={activeTab}
                  onTabChange={setActiveTab}
                  items={[
                    { id: '1', label: 'Home', icon: 'home' },
                    { id: '2', label: 'Search', icon: 'search' },
                    { id: '3', label: 'Explore', icon: 'explore' },
                    { id: '4', label: 'Account', icon: 'person', badgeValue: '2' },
                  ]}
                />
              </div>
            </CatalogCard>

            <div style={{ height: '32px' }} className="catalog-grid-full" />

            <CatalogCard
              title="Navigation Rail & Drawer (Interactive Layout)"
              className="catalog-grid-full"
            >
              <div className="navigation-demo-container">
                <NavigationRail
                  activeIndex={0}
                  items={[
                    { id: '1', label: 'Mail', icon: 'mail' },
                    { id: '2', label: 'Chat', icon: 'chat' },
                    { id: '3', label: 'Rooms', icon: 'groups' },
                    { id: '4', label: 'Meet', icon: 'video_camera_front' },
                  ]}
                />

                <NavigationDrawer opened={isDrawerOpen} className="drawer-demo">
                  <List>
                    <div style={{ padding: '1.5rem', fontWeight: 600, fontSize: '1.25rem' }}>
                      Mail
                    </div>
                    <div
                      style={
                        {
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.75rem 1.5rem',
                          backgroundColor: 'var(--md-sys-color-secondary-container)',
                          borderRadius: '0 6.25rem 6.25rem 0',
                          marginRight: '0.75rem',
                          color: 'var(--md-sys-color-on-secondary-container)',
                        } as React.CSSProperties
                      }
                    >
                      <Icon>inbox</Icon> <span>Inbox</span>
                    </div>
                    <div
                      style={
                        {
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.75rem 1.5rem',
                        } as React.CSSProperties
                      }
                    >
                      <Icon>send</Icon> <span>Sent</span>
                    </div>
                    <div
                      style={
                        {
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.75rem 1.5rem',
                        } as React.CSSProperties
                      }
                    >
                      <Icon>favorite</Icon> <span>Starred</span>
                    </div>
                    <Divider />
                    <div style={{ padding: '1rem 1.5rem', opacity: 0.6, fontSize: '0.875rem' }}>
                      Labels
                    </div>
                    <div
                      style={
                        {
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.75rem 1.5rem',
                        } as React.CSSProperties
                      }
                    >
                      <Icon>label</Icon> <span>Work</span>
                    </div>
                  </List>
                </NavigationDrawer>

                <div className="demo-showcase-content">
                  <div className="demo-max-width-wrapper">
                    <header
                      style={
                        {
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        } as React.CSSProperties
                      }
                    >
                      <h2 style={{ fontSize: '2rem', margin: 0 }}>Dashboard Example</h2>
                      <Button variant="outlined" onClick={() => setIsDrawerOpen(!isDrawerOpen)}>
                        Toggle Drawer
                      </Button>
                    </header>
                    <Card variant="filled" style={{ padding: '1.5rem' }}>
                      <h3 style={{ marginTop: 0 }}>Welcome back, User</h3>
                      <p style={{ opacity: 0.8 }}>
                        This demo shows how navigation components work together in a real layout.
                        Use the button above to toggle the Navigation Drawer.
                      </p>
                    </Card>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <Card variant="outlined" style={{ padding: '1.5rem' }}>
                        <div style={{ fontWeight: 600 }}>Active Projects</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>12</div>
                      </Card>
                      <Card variant="outlined" style={{ padding: '1.5rem' }}>
                        <div style={{ fontWeight: 600 }}>Total Hours</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>148</div>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </CatalogCard>
          </Section>
        </div>

        <CatalogCard title="Overlays & Triggers">
          <div className="flex-wrap-center" style={{ gap: '16px' }}>
            <Button
              variant="filled"
              onClick={() =>
                (
                  document.getElementById('catalog-dialog') as HTMLElement & { show: () => void }
                )?.show()
              }
            >
              Open Dialog
            </Button>
            <div style={{ position: 'relative' }}>
              <IconButton
                id="menu-trigger"
                onClick={() =>
                  (
                    document.getElementById('catalog-menu') as HTMLElement & { show: () => void }
                  )?.show()
                }
              >
                <Icon>more_vert</Icon>
              </IconButton>
              <Menu anchor="menu-trigger" id="catalog-menu">
                <div style={{ padding: '12px 24px', cursor: 'pointer' }}>Settings</div>
                <div style={{ padding: '12px 24px', cursor: 'pointer' }}>Help & Feedback</div>
                <Divider />
                <div
                  style={{
                    padding: '12px 24px',
                    cursor: 'pointer',
                    color: 'var(--md-sys-color-error)',
                  }}
                >
                  Logout
                </div>
              </Menu>
            </div>
          </div>
        </CatalogCard>
      </Section>

      {/* DIALOG COMPONENT (outside of normal flow) */}
      <Dialog id="catalog-dialog">
        <div slot="headline">Confirm Action</div>
        <div slot="content">
          This is a high-fidelity Material Design 3 dialog. It supports slots for headlines,
          content, and actions.
        </div>
        <div slot="actions">
          <Button
            variant="text"
            onClick={() =>
              (
                document.getElementById('catalog-dialog') as HTMLElement & { close: () => void }
              )?.close()
            }
          >
            Cancel
          </Button>
          <Button
            variant="filled"
            onClick={() =>
              (
                document.getElementById('catalog-dialog') as HTMLElement & { close: () => void }
              )?.close()
            }
          >
            Accept
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
