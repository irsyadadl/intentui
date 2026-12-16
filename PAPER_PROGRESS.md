# Intent UI migration to Paper

[Open Intent UI in Paper](https://app.paper.design/file/01M9Z7DCBHSXFGD78RC5VF8FH7/Pa1) · [Button showcase](https://app.paper.design/file/01M9Z7DCBHSXFGD78RC5VF8FH7/Pa1/a2)

**Resume with Batch 01, Avatar.** Button is verified. The other four definitions in this batch already exist in Paper. Verify them in place, starting with Avatar (`Ca2`).

| Complete | Pending verification | Pending | Total exports | Source files | Batches |
| -------: | -------------------: | ------: | ------------: | -----------: | ------: |
|        1 |                   10 |     315 |           326 |           89 |      66 |

The inventory covers named component exports in `src/components/ui/*.tsx` at `9a20786b`. Each row identifies an export by its source path and name. Shared exports can use the same Paper definition. The inventory includes compound parts and providers so each has an explicit disposition. Hooks, types, constants and documentation-only behaviors such as Autocomplete and Virtualizer are outside the count. Context Menu is covered by Menu.

## Migration procedure

**Pending verification** means the definition already exists. Open its recorded ID and verify the source link, properties, slots and showcase. Never recreate it. If the ID is missing or mismatched, reconcile the inventory and mark the row blocked until resolved.

1. Resume at the first unresolved row in order, including any interrupted or blocked item. Work in batches of five. The final batch contains the remainder.
2. Before each creation, call Paper MCP `get_basic_info` on the linked file. Compare the entire component list with the tracker by name, source path, export and alias target. Inspect candidates with `get_jsx_component` and their instances with `find_nodes`. Repeat this check after interruptions, even if the row is pending.
3. Reuse a matching definition and record its existing ID. Follow aliases to their original implementations. If a match is ambiguous, mark it blocked and record why. Never create a second definition to resolve a conflict. Compare `calendar2.tsx` with `calendar.tsx` before treating any export as distinct. Check both DateInput implementations by path.
4. Read the source, examples and theme. Keep source files unchanged. For a missing component, mark the row in progress before importing. Save the returned Paper ID immediately, then verify the source link, defaults, editable props, slots and rendered variants. Fix issues on that same ID.
5. After each verified import, update the row, totals, resume point and log immediately. Use **Complete** for verified definitions, **Reused** for confirmed shared IDs, or **Covered** for behavior represented by a parent. Identify the parent and explain coverage in the log. Keep unresolved items **Pending**, **Pending verification**, **In progress** or **Blocked**. Reconcile all five rows with Paper before advancing.

## Verification log

| Batch | Export | Paper component ID | Source                                                       | Verification                                                                                 |
| ----- | ------ | ------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| 01    | Button | `Ca1`              | [src/components/ui/button.tsx](src/components/ui/button.tsx) | Existing definition and named export link verified at `9a20786b`. State previews are static. |

## Migration queue

### Batch 01

| Component      | Status               | Paper component ID | Source file                                                                    | Check before import |
| -------------- | -------------------- | ------------------ | ------------------------------------------------------------------------------ | ------------------- |
| Button         | Complete             | `Ca1`              | [src/components/ui/button.tsx](src/components/ui/button.tsx)                   | —                   |
| Avatar         | Pending verification | `Ca2`              | [src/components/ui/avatar.tsx](src/components/ui/avatar.tsx)                   | Verify in place     |
| Badge          | Pending verification | `Ca3`              | [src/components/ui/badge.tsx](src/components/ui/badge.tsx)                     | Verify in place     |
| Loader         | Pending verification | `Ca4`              | [src/components/ui/loader.tsx](src/components/ui/loader.tsx)                   | Verify in place     |
| ProgressCircle | Pending verification | `Ca5`              | [src/components/ui/progress-circle.tsx](src/components/ui/progress-circle.tsx) | Verify in place     |

### Batch 02

| Component       | Status               | Paper component ID | Source file                                                              | Check before import |
| --------------- | -------------------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| AreaChart       | Pending              | —                  | [src/components/ui/area-chart.tsx](src/components/ui/area-chart.tsx)     | —                   |
| BarChart        | Pending              | —                  | [src/components/ui/bar-chart.tsx](src/components/ui/bar-chart.tsx)       | —                   |
| Breadcrumbs     | Pending              | —                  | [src/components/ui/breadcrumbs.tsx](src/components/ui/breadcrumbs.tsx)   | —                   |
| BreadcrumbsItem | Pending              | —                  | [src/components/ui/breadcrumbs.tsx](src/components/ui/breadcrumbs.tsx)   | —                   |
| ButtonGroup     | Pending verification | `Ca7`              | [src/components/ui/button-group.tsx](src/components/ui/button-group.tsx) | Verify in place     |

### Batch 03

| Component          | Status               | Paper component ID | Source file                                                              | Check before import         |
| ------------------ | -------------------- | ------------------ | ------------------------------------------------------------------------ | --------------------------- |
| ButtonGroupText    | Pending verification | `Ca6`              | [src/components/ui/button-group.tsx](src/components/ui/button-group.tsx) | Verify in place             |
| Calendar           | Pending              | —                  | [src/components/ui/calendar.tsx](src/components/ui/calendar.tsx)         | —                           |
| CalendarHeader     | Pending              | —                  | [src/components/ui/calendar.tsx](src/components/ui/calendar.tsx)         | —                           |
| CalendarGridHeader | Pending              | —                  | [src/components/ui/calendar.tsx](src/components/ui/calendar.tsx)         | —                           |
| Calendar           | Pending              | —                  | [src/components/ui/calendar2.tsx](src/components/ui/calendar2.tsx)       | Compare with `calendar.tsx` |

### Batch 04

| Component          | Status  | Paper component ID | Source file                                                        | Check before import         |
| ------------------ | ------- | ------------------ | ------------------------------------------------------------------ | --------------------------- |
| CalendarHeader     | Pending | —                  | [src/components/ui/calendar2.tsx](src/components/ui/calendar2.tsx) | Compare with `calendar.tsx` |
| CalendarGridHeader | Pending | —                  | [src/components/ui/calendar2.tsx](src/components/ui/calendar2.tsx) | Compare with `calendar.tsx` |
| Card               | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)           | —                           |
| CardHeader         | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)           | —                           |
| CardTitle          | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)           | —                           |

### Batch 05

| Component       | Status  | Paper component ID | Source file                                                      | Check before import |
| --------------- | ------- | ------------------ | ---------------------------------------------------------------- | ------------------- |
| CardDescription | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)         | —                   |
| CardAction      | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)         | —                   |
| CardContent     | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)         | —                   |
| CardFooter      | Pending | —                  | [src/components/ui/card.tsx](src/components/ui/card.tsx)         | —                   |
| Carousel        | Pending | —                  | [src/components/ui/carousel.tsx](src/components/ui/carousel.tsx) | —                   |

### Batch 06

| Component       | Status  | Paper component ID | Source file                                                      | Check before import |
| --------------- | ------- | ------------------ | ---------------------------------------------------------------- | ------------------- |
| CarouselContent | Pending | —                  | [src/components/ui/carousel.tsx](src/components/ui/carousel.tsx) | —                   |
| CarouselItem    | Pending | —                  | [src/components/ui/carousel.tsx](src/components/ui/carousel.tsx) | —                   |
| CarouselHandler | Pending | —                  | [src/components/ui/carousel.tsx](src/components/ui/carousel.tsx) | —                   |
| CarouselButton  | Pending | —                  | [src/components/ui/carousel.tsx](src/components/ui/carousel.tsx) | —                   |
| Chart           | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx)       | —                   |

### Batch 07

| Component     | Status  | Paper component ID | Source file                                                | Check before import |
| ------------- | ------- | ------------------ | ---------------------------------------------------------- | ------------------- |
| ChartTooltip  | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx) | —                   |
| ChartLegend   | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx) | —                   |
| XAxis         | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx) | —                   |
| YAxis         | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx) | —                   |
| CartesianGrid | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx) | —                   |

### Batch 08

| Component           | Status  | Paper component ID | Source file                                                      | Check before import |
| ------------------- | ------- | ------------------ | ---------------------------------------------------------------- | ------------------- |
| ChartTooltipContent | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx)       | —                   |
| ChartLegendContent  | Pending | —                  | [src/components/ui/chart.tsx](src/components/ui/chart.tsx)       | —                   |
| CheckboxGroup       | Pending | —                  | [src/components/ui/checkbox.tsx](src/components/ui/checkbox.tsx) | —                   |
| CheckboxField       | Pending | —                  | [src/components/ui/checkbox.tsx](src/components/ui/checkbox.tsx) | —                   |
| Checkbox            | Pending | —                  | [src/components/ui/checkbox.tsx](src/components/ui/checkbox.tsx) | —                   |

### Batch 09

| Component            | Status  | Paper component ID | Source file                                                          | Check before import |
| -------------------- | ------- | ------------------ | -------------------------------------------------------------------- | ------------------- |
| ChoiceBox            | Pending | —                  | [src/components/ui/choice-box.tsx](src/components/ui/choice-box.tsx) | —                   |
| ChoiceBoxItem        | Pending | —                  | [src/components/ui/choice-box.tsx](src/components/ui/choice-box.tsx) | —                   |
| ChoiceBoxLabel       | Pending | —                  | [src/components/ui/choice-box.tsx](src/components/ui/choice-box.tsx) | —                   |
| ChoiceBoxDescription | Pending | —                  | [src/components/ui/choice-box.tsx](src/components/ui/choice-box.tsx) | —                   |
| ColorArea            | Pending | —                  | [src/components/ui/color-area.tsx](src/components/ui/color-area.tsx) | —                   |

### Batch 10

| Component         | Status  | Paper component ID | Source file                                                              | Check before import |
| ----------------- | ------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| ColorField        | Pending | —                  | [src/components/ui/color-field.tsx](src/components/ui/color-field.tsx)   | —                   |
| ColorPicker       | Pending | —                  | [src/components/ui/color-picker.tsx](src/components/ui/color-picker.tsx) | —                   |
| EyeDropper        | Pending | —                  | [src/components/ui/color-picker.tsx](src/components/ui/color-picker.tsx) | —                   |
| ColorSlider       | Pending | —                  | [src/components/ui/color-slider.tsx](src/components/ui/color-slider.tsx) | —                   |
| ColorSliderOutput | Pending | —                  | [src/components/ui/color-slider.tsx](src/components/ui/color-slider.tsx) | —                   |

### Batch 11

| Component             | Status  | Paper component ID | Source file                                                                            | Check before import |
| --------------------- | ------- | ------------------ | -------------------------------------------------------------------------------------- | ------------------- |
| ColorSliderTrack      | Pending | —                  | [src/components/ui/color-slider.tsx](src/components/ui/color-slider.tsx)               | —                   |
| ColorSwatchPicker     | Pending | —                  | [src/components/ui/color-swatch-picker.tsx](src/components/ui/color-swatch-picker.tsx) | —                   |
| ColorSwatchPickerItem | Pending | —                  | [src/components/ui/color-swatch-picker.tsx](src/components/ui/color-swatch-picker.tsx) | —                   |
| ColorSwatch           | Pending | —                  | [src/components/ui/color-swatch.tsx](src/components/ui/color-swatch.tsx)               | —                   |
| ColorThumb            | Pending | —                  | [src/components/ui/color-thumb.tsx](src/components/ui/color-thumb.tsx)                 | —                   |

### Batch 12

| Component       | Status  | Paper component ID | Source file                                                            | Check before import |
| --------------- | ------- | ------------------ | ---------------------------------------------------------------------- | ------------------- |
| ColorWheel      | Pending | —                  | [src/components/ui/color-wheel.tsx](src/components/ui/color-wheel.tsx) | —                   |
| ComboBox        | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx)     | —                   |
| ComboBoxContent | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx)     | —                   |
| ComboBoxInput   | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx)     | —                   |
| ComboBoxValue   | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx)     | —                   |

### Batch 13

| Component             | Status  | Paper component ID | Source file                                                        | Check before import             |
| --------------------- | ------- | ------------------ | ------------------------------------------------------------------ | ------------------------------- |
| ComboBoxSection       | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx) | Resolve `DropdownSection`       |
| ComboBoxSectionHeader | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx) | Resolve `DropdownSectionHeader` |
| ComboBoxItem          | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx) | Resolve `DropdownItem`          |
| ComboBoxLabel         | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx) | Resolve `DropdownLabel`         |
| ComboBoxDescription   | Pending | —                  | [src/components/ui/combo-box.tsx](src/components/ui/combo-box.tsx) | Resolve `DropdownDescription`   |

### Batch 14

| Component                | Status  | Paper component ID | Source file                                                              | Check before import |
| ------------------------ | ------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| CommandMenu              | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuSearch        | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuList          | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuSection       | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuSectionHeader | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |

### Batch 15

| Component              | Status  | Paper component ID | Source file                                                              | Check before import |
| ---------------------- | ------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| CommandMenuItem        | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuDescription | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuSeparator   | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuFooter      | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                   |
| CommandMenuLabel       | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | Resolve `MenuLabel` |

### Batch 16

| Component           | Status  | Paper component ID | Source file                                                              | Check before import           |
| ------------------- | ------- | ------------------ | ------------------------------------------------------------------------ | ----------------------------- |
| CommandMenuShortcut | Pending | —                  | [src/components/ui/command-menu.tsx](src/components/ui/command-menu.tsx) | —                             |
| Container           | Pending | —                  | [src/components/ui/container.tsx](src/components/ui/container.tsx)       | —                             |
| DateField           | Pending | —                  | [src/components/ui/date-field.tsx](src/components/ui/date-field.tsx)     | —                             |
| DateInput           | Pending | —                  | [src/components/ui/date-field.tsx](src/components/ui/date-field.tsx)     | Verify implementation by path |
| DatePicker          | Pending | —                  | [src/components/ui/date-picker.tsx](src/components/ui/date-picker.tsx)   | —                             |

### Batch 17

| Component              | Status  | Paper component ID | Source file                                                                        | Check before import           |
| ---------------------- | ------- | ------------------ | ---------------------------------------------------------------------------------- | ----------------------------- |
| DatePickerTrigger      | Pending | —                  | [src/components/ui/date-picker.tsx](src/components/ui/date-picker.tsx)             | —                             |
| DateRangePicker        | Pending | —                  | [src/components/ui/date-range-picker.tsx](src/components/ui/date-range-picker.tsx) | —                             |
| DateRangePickerTrigger | Pending | —                  | [src/components/ui/date-range-picker.tsx](src/components/ui/date-range-picker.tsx) | —                             |
| DateInput              | Pending | —                  | [src/components/ui/date-range-picker.tsx](src/components/ui/date-range-picker.tsx) | Verify implementation by path |
| DescriptionList        | Pending | —                  | [src/components/ui/description-list.tsx](src/components/ui/description-list.tsx)   | —                             |

### Batch 18

| Component          | Status  | Paper component ID | Source file                                                                      | Check before import              |
| ------------------ | ------- | ------------------ | -------------------------------------------------------------------------------- | -------------------------------- |
| DescriptionTerm    | Pending | —                  | [src/components/ui/description-list.tsx](src/components/ui/description-list.tsx) | —                                |
| DescriptionDetails | Pending | —                  | [src/components/ui/description-list.tsx](src/components/ui/description-list.tsx) | —                                |
| DialogTrigger      | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx)                     | Resolve `DialogTriggerPrimitive` |
| Dialog             | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx)                     | —                                |
| DialogHeader       | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx)                     | —                                |

### Batch 19

| Component         | Status  | Paper component ID | Source file                                                  | Check before import |
| ----------------- | ------- | ------------------ | ------------------------------------------------------------ | ------------------- |
| DialogTitle       | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx) | —                   |
| DialogDescription | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx) | —                   |
| DialogBody        | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx) | —                   |
| DialogFooter      | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx) | —                   |
| DialogClose       | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx) | —                   |

### Batch 20

| Component           | Status  | Paper component ID | Source file                                                                      | Check before import |
| ------------------- | ------- | ------------------ | -------------------------------------------------------------------------------- | ------------------- |
| DialogCloseIcon     | Pending | —                  | [src/components/ui/dialog.tsx](src/components/ui/dialog.tsx)                     | —                   |
| DisclosureGroup     | Pending | —                  | [src/components/ui/disclosure-group.tsx](src/components/ui/disclosure-group.tsx) | —                   |
| Disclosure          | Pending | —                  | [src/components/ui/disclosure-group.tsx](src/components/ui/disclosure-group.tsx) | —                   |
| DisclosureTrigger   | Pending | —                  | [src/components/ui/disclosure-group.tsx](src/components/ui/disclosure-group.tsx) | —                   |
| DisclosureIndicator | Pending | —                  | [src/components/ui/disclosure-group.tsx](src/components/ui/disclosure-group.tsx) | —                   |

### Batch 21

| Component             | Status  | Paper component ID | Source file                                                                      | Check before import |
| --------------------- | ------- | ------------------ | -------------------------------------------------------------------------------- | ------------------- |
| DisclosurePanel       | Pending | —                  | [src/components/ui/disclosure-group.tsx](src/components/ui/disclosure-group.tsx) | —                   |
| DropZone              | Pending | —                  | [src/components/ui/drop-zone.tsx](src/components/ui/drop-zone.tsx)               | —                   |
| DropdownSection       | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx)                 | —                   |
| DropdownSectionHeader | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx)                 | —                   |
| DropdownItem          | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx)                 | —                   |

### Batch 22

| Component           | Status  | Paper component ID | Source file                                                      | Check before import |
| ------------------- | ------- | ------------------ | ---------------------------------------------------------------- | ------------------- |
| DropdownLabel       | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx) | —                   |
| DropdownDescription | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx) | —                   |
| DropdownSeparator   | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx) | —                   |
| DropdownKeyboard    | Pending | —                  | [src/components/ui/dropdown.tsx](src/components/ui/dropdown.tsx) | —                   |
| Label               | Pending | —                  | [src/components/ui/field.tsx](src/components/ui/field.tsx)       | —                   |

### Batch 23

| Component   | Status  | Paper component ID | Source file                                                | Check before import |
| ----------- | ------- | ------------------ | ---------------------------------------------------------- | ------------------- |
| Description | Pending | —                  | [src/components/ui/field.tsx](src/components/ui/field.tsx) | —                   |
| Fieldset    | Pending | —                  | [src/components/ui/field.tsx](src/components/ui/field.tsx) | —                   |
| FieldGroup  | Pending | —                  | [src/components/ui/field.tsx](src/components/ui/field.tsx) | —                   |
| FieldError  | Pending | —                  | [src/components/ui/field.tsx](src/components/ui/field.tsx) | —                   |
| Legend      | Pending | —                  | [src/components/ui/field.tsx](src/components/ui/field.tsx) | —                   |

### Batch 24

| Component       | Status               | Paper component ID | Source file                                                              | Check before import |
| --------------- | -------------------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| FileTrigger     | Pending verification | `Ca9`              | [src/components/ui/file-trigger.tsx](src/components/ui/file-trigger.tsx) | Verify in place     |
| GridList        | Pending              | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx)       | —                   |
| GridListSection | Pending              | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx)       | —                   |
| GridListHeader  | Pending              | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx)       | —                   |
| GridListItem    | Pending              | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx)       | —                   |

### Batch 25

| Component           | Status  | Paper component ID | Source file                                                        | Check before import |
| ------------------- | ------- | ------------------ | ------------------------------------------------------------------ | ------------------- |
| GridListEmptyState  | Pending | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx) | —                   |
| GridListSpacer      | Pending | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx) | —                   |
| GridListStart       | Pending | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx) | —                   |
| GridListLabel       | Pending | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx) | —                   |
| GridListDescription | Pending | —                  | [src/components/ui/grid-list.tsx](src/components/ui/grid-list.tsx) | —                   |

### Batch 26

| Component       | Status  | Paper component ID | Source file                                                        | Check before import |
| --------------- | ------- | ------------------ | ------------------------------------------------------------------ | ------------------- |
| Heading         | Pending | —                  | [src/components/ui/heading.tsx](src/components/ui/heading.tsx)     | —                   |
| InputOTP        | Pending | —                  | [src/components/ui/input-otp.tsx](src/components/ui/input-otp.tsx) | —                   |
| InputOTPControl | Pending | —                  | [src/components/ui/input-otp.tsx](src/components/ui/input-otp.tsx) | —                   |
| InputOTPGroup   | Pending | —                  | [src/components/ui/input-otp.tsx](src/components/ui/input-otp.tsx) | —                   |
| InputOTPSlot    | Pending | —                  | [src/components/ui/input-otp.tsx](src/components/ui/input-otp.tsx) | —                   |

### Batch 27

| Component         | Status  | Paper component ID | Source file                                                        | Check before import |
| ----------------- | ------- | ------------------ | ------------------------------------------------------------------ | ------------------- |
| InputOTPSeparator | Pending | —                  | [src/components/ui/input-otp.tsx](src/components/ui/input-otp.tsx) | —                   |
| InputOTPLabel     | Pending | —                  | [src/components/ui/input-otp.tsx](src/components/ui/input-otp.tsx) | —                   |
| Input             | Pending | —                  | [src/components/ui/input.tsx](src/components/ui/input.tsx)         | —                   |
| InputGroup        | Pending | —                  | [src/components/ui/input.tsx](src/components/ui/input.tsx)         | —                   |
| Keyboard          | Pending | —                  | [src/components/ui/keyboard.tsx](src/components/ui/keyboard.tsx)   | —                   |

### Batch 28

| Component          | Status  | Paper component ID | Source file                                                            | Check before import |
| ------------------ | ------- | ------------------ | ---------------------------------------------------------------------- | ------------------- |
| Leaderboard        | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LeaderboardHeader  | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LeaderboardTitle   | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LeaderboardAction  | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LeaderboardContent | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |

### Batch 29

| Component        | Status  | Paper component ID | Source file                                                            | Check before import |
| ---------------- | ------- | ------------------ | ---------------------------------------------------------------------- | ------------------- |
| LeaderboardItem  | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LeaderboardStart | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LeaderboardEnd   | Pending | —                  | [src/components/ui/leaderboard.tsx](src/components/ui/leaderboard.tsx) | —                   |
| LineChart        | Pending | —                  | [src/components/ui/line-chart.tsx](src/components/ui/line-chart.tsx)   | —                   |
| Link             | Pending | —                  | [src/components/ui/link.tsx](src/components/ui/link.tsx)               | —                   |

### Batch 30

| Component            | Status  | Paper component ID | Source file                                                      | Check before import             |
| -------------------- | ------- | ------------------ | ---------------------------------------------------------------- | ------------------------------- |
| ListBox              | Pending | —                  | [src/components/ui/list-box.tsx](src/components/ui/list-box.tsx) | —                               |
| ListBoxItem          | Pending | —                  | [src/components/ui/list-box.tsx](src/components/ui/list-box.tsx) | —                               |
| ListBoxSection       | Pending | —                  | [src/components/ui/list-box.tsx](src/components/ui/list-box.tsx) | —                               |
| ListBoxSectionHeader | Pending | —                  | [src/components/ui/list-box.tsx](src/components/ui/list-box.tsx) | Resolve `DropdownSectionHeader` |
| ListBoxLabel         | Pending | —                  | [src/components/ui/list-box.tsx](src/components/ui/list-box.tsx) | Resolve `DropdownLabel`         |

### Batch 31

| Component          | Status  | Paper component ID | Source file                                                      | Check before import            |
| ------------------ | ------- | ------------------ | ---------------------------------------------------------------- | ------------------------------ |
| ListBoxDescription | Pending | —                  | [src/components/ui/list-box.tsx](src/components/ui/list-box.tsx) | Resolve `DropdownDescription`  |
| MenuTrigger        | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx)         | Resolve `MenuTriggerPrimitive` |
| MenuSubMenu        | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx)         | Resolve `SubmenuTrigger`       |
| Menu               | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx)         | —                              |
| MenuItem           | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx)         | —                              |

### Batch 32

| Component         | Status  | Paper component ID | Source file                                              | Check before import             |
| ----------------- | ------- | ------------------ | -------------------------------------------------------- | ------------------------------- |
| MenuHeader        | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx) | —                               |
| MenuSection       | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx) | —                               |
| MenuSectionHeader | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx) | Resolve `DropdownSectionHeader` |
| MenuSeparator     | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx) | Resolve `DropdownSeparator`     |
| MenuShortcut      | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx) | Resolve `DropdownKeyboard`      |

### Batch 33

| Component       | Status  | Paper component ID | Source file                                                | Check before import           |
| --------------- | ------- | ------------------ | ---------------------------------------------------------- | ----------------------------- |
| MenuLabel       | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx)   | Resolve `DropdownLabel`       |
| MenuDescription | Pending | —                  | [src/components/ui/menu.tsx](src/components/ui/menu.tsx)   | Resolve `DropdownDescription` |
| Meter           | Pending | —                  | [src/components/ui/meter.tsx](src/components/ui/meter.tsx) | —                             |
| MeterTrack      | Pending | —                  | [src/components/ui/meter.tsx](src/components/ui/meter.tsx) | —                             |
| MeterValue      | Pending | —                  | [src/components/ui/meter.tsx](src/components/ui/meter.tsx) | —                             |

### Batch 34

| Component             | Status  | Paper component ID | Source file                                                                    | Check before import   |
| --------------------- | ------- | ------------------ | ------------------------------------------------------------------------------ | --------------------- |
| MeterHeader           | Pending | —                  | [src/components/ui/meter.tsx](src/components/ui/meter.tsx)                     | —                     |
| MultipleSelectContent | Pending | —                  | [src/components/ui/multiple-select.tsx](src/components/ui/multiple-select.tsx) | —                     |
| MultipleSelect        | Pending | —                  | [src/components/ui/multiple-select.tsx](src/components/ui/multiple-select.tsx) | —                     |
| MultipleSelectItem    | Pending | —                  | [src/components/ui/multiple-select.tsx](src/components/ui/multiple-select.tsx) | Resolve `ListBoxItem` |
| NativeSelect          | Pending | —                  | [src/components/ui/native-select.tsx](src/components/ui/native-select.tsx)     | —                     |

### Batch 35

| Component           | Status  | Paper component ID | Source file                                                                | Check before import |
| ------------------- | ------- | ------------------ | -------------------------------------------------------------------------- | ------------------- |
| NativeSelectContent | Pending | —                  | [src/components/ui/native-select.tsx](src/components/ui/native-select.tsx) | —                   |
| NavbarProvider      | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)               | —                   |
| Navbar              | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)               | —                   |
| NavbarSection       | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)               | —                   |
| NavbarItem          | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)               | —                   |

### Batch 36

| Component       | Status  | Paper component ID | Source file                                                  | Check before import |
| --------------- | ------- | ------------------ | ------------------------------------------------------------ | ------------------- |
| NavbarSpacer    | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx) | —                   |
| NavbarStart     | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx) | —                   |
| NavbarGap       | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx) | —                   |
| NavbarSeparator | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx) | —                   |
| NavbarMobile    | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx) | —                   |

### Batch 37

| Component     | Status  | Paper component ID | Source file                                                              | Check before import |
| ------------- | ------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| NavbarInset   | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)             | —                   |
| NavbarTrigger | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)             | —                   |
| NavbarLabel   | Pending | —                  | [src/components/ui/navbar.tsx](src/components/ui/navbar.tsx)             | —                   |
| Note          | Pending | —                  | [src/components/ui/note.tsx](src/components/ui/note.tsx)                 | —                   |
| NumberField   | Pending | —                  | [src/components/ui/number-field.tsx](src/components/ui/number-field.tsx) | —                   |

### Batch 38

| Component         | Status  | Paper component ID | Source file                                                              | Check before import |
| ----------------- | ------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| NumberInput       | Pending | —                  | [src/components/ui/number-field.tsx](src/components/ui/number-field.tsx) | —                   |
| StepperButton     | Pending | —                  | [src/components/ui/number-field.tsx](src/components/ui/number-field.tsx) | —                   |
| Pagination        | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx)     | —                   |
| PaginationSection | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx)     | —                   |
| PaginationList    | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx)     | —                   |

### Batch 39

| Component          | Status  | Paper component ID | Source file                                                          | Check before import |
| ------------------ | ------- | ------------------ | -------------------------------------------------------------------- | ------------------- |
| PaginationItem     | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationFirst    | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationPrevious | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationNext     | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationLast     | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |

### Batch 40

| Component        | Status  | Paper component ID | Source file                                                          | Check before import |
| ---------------- | ------- | ------------------ | -------------------------------------------------------------------- | ------------------- |
| PaginationSpacer | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationGap    | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationLabel  | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | —                   |
| PaginationInfo   | Pending | —                  | [src/components/ui/pagination.tsx](src/components/ui/pagination.tsx) | Resolve `Text`      |
| PieChart         | Pending | —                  | [src/components/ui/pie-chart.tsx](src/components/ui/pie-chart.tsx)   | —                   |

### Batch 41

| Component      | Status  | Paper component ID | Source file                                                    | Check before import     |
| -------------- | ------- | ------------------ | -------------------------------------------------------------- | ----------------------- |
| PopoverTrigger | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogTrigger` |
| PopoverTitle   | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogTitle`   |
| PopoverHeader  | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogHeader`  |
| PopoverBody    | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogBody`    |
| PopoverFooter  | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogFooter`  |

### Batch 42

| Component          | Status  | Paper component ID | Source file                                                    | Check before import               |
| ------------------ | ------- | ------------------ | -------------------------------------------------------------- | --------------------------------- |
| Popover            | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | —                                 |
| PopoverClose       | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogClose`             |
| PopoverDescription | Pending | —                  | [src/components/ui/popover.tsx](src/components/ui/popover.tsx) | Resolve `DialogDescription`       |
| PreviewTrigger     | Pending | —                  | [src/components/ui/preview.tsx](src/components/ui/preview.tsx) | Resolve `PreviewTriggerPrimitive` |
| Preview            | Pending | —                  | [src/components/ui/preview.tsx](src/components/ui/preview.tsx) | —                                 |

### Batch 43

| Component         | Status  | Paper component ID | Source file                                                                | Check before import |
| ----------------- | ------- | ------------------ | -------------------------------------------------------------------------- | ------------------- |
| ProgressBar       | Pending | —                  | [src/components/ui/progress-bar.tsx](src/components/ui/progress-bar.tsx)   | —                   |
| ProgressBarHeader | Pending | —                  | [src/components/ui/progress-bar.tsx](src/components/ui/progress-bar.tsx)   | —                   |
| ProgressBarValue  | Pending | —                  | [src/components/ui/progress-bar.tsx](src/components/ui/progress-bar.tsx)   | —                   |
| ProgressBarTrack  | Pending | —                  | [src/components/ui/progress-bar.tsx](src/components/ui/progress-bar.tsx)   | —                   |
| ProgressList      | Pending | —                  | [src/components/ui/progress-list.tsx](src/components/ui/progress-list.tsx) | —                   |

### Batch 44

| Component        | Status  | Paper component ID | Source file                                                                      | Check before import |
| ---------------- | ------- | ------------------ | -------------------------------------------------------------------------------- | ------------------- |
| ProgressListItem | Pending | —                  | [src/components/ui/progress-list.tsx](src/components/ui/progress-list.tsx)       | —                   |
| RadarChart       | Pending | —                  | [src/components/ui/radar-chart.tsx](src/components/ui/radar-chart.tsx)           | —                   |
| RadialBarChart   | Pending | —                  | [src/components/ui/radial-bar-chart.tsx](src/components/ui/radial-bar-chart.tsx) | —                   |
| RadioGroup       | Pending | —                  | [src/components/ui/radio.tsx](src/components/ui/radio.tsx)                       | —                   |
| RadioField       | Pending | —                  | [src/components/ui/radio.tsx](src/components/ui/radio.tsx)                       | —                   |

### Batch 45

| Component     | Status  | Paper component ID | Source file                                                                  | Check before import |
| ------------- | ------- | ------------------ | ---------------------------------------------------------------------------- | ------------------- |
| Radio         | Pending | —                  | [src/components/ui/radio.tsx](src/components/ui/radio.tsx)                   | —                   |
| RangeCalendar | Pending | —                  | [src/components/ui/range-calendar.tsx](src/components/ui/range-calendar.tsx) | —                   |
| ScrollArea    | Pending | —                  | [src/components/ui/scroll-area.tsx](src/components/ui/scroll-area.tsx)       | —                   |
| SearchField   | Pending | —                  | [src/components/ui/search-field.tsx](src/components/ui/search-field.tsx)     | —                   |
| SearchInput   | Pending | —                  | [src/components/ui/search-field.tsx](src/components/ui/search-field.tsx)     | —                   |

### Batch 46

| Component           | Status  | Paper component ID | Source file                                                  | Check before import             |
| ------------------- | ------- | ------------------ | ------------------------------------------------------------ | ------------------------------- |
| Select              | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx) | —                               |
| SelectContent       | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx) | —                               |
| SelectTrigger       | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx) | —                               |
| SelectSection       | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx) | Resolve `DropdownSection`       |
| SelectSectionHeader | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx) | Resolve `DropdownSectionHeader` |

### Batch 47

| Component         | Status  | Paper component ID | Source file                                                        | Check before import           |
| ----------------- | ------- | ------------------ | ------------------------------------------------------------------ | ----------------------------- |
| SelectSeparator   | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx)       | Resolve `DropdownSeparator`   |
| SelectLabel       | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx)       | Resolve `DropdownLabel`       |
| SelectDescription | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx)       | Resolve `DropdownDescription` |
| SelectItem        | Pending | —                  | [src/components/ui/select.tsx](src/components/ui/select.tsx)       | Resolve `DropdownItem`        |
| Separator         | Pending | —                  | [src/components/ui/separator.tsx](src/components/ui/separator.tsx) | —                             |

### Batch 48

| Component    | Status  | Paper component ID | Source file                                                | Check before import             |
| ------------ | ------- | ------------------ | ---------------------------------------------------------- | ------------------------------- |
| SheetTrigger | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx) | Resolve `SheetTriggerPrimitive` |
| Sheet        | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx) | —                               |
| SheetFooter  | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx) | Resolve `DialogFooter`          |
| SheetHeader  | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx) | Resolve `DialogHeader`          |
| SheetTitle   | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx) | Resolve `DialogTitle`           |

### Batch 49

| Component        | Status  | Paper component ID | Source file                                                        | Check before import         |
| ---------------- | ------- | ------------------ | ------------------------------------------------------------------ | --------------------------- |
| SheetDescription | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx)         | Resolve `DialogDescription` |
| SheetBody        | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx)         | Resolve `DialogBody`        |
| SheetClose       | Pending | —                  | [src/components/ui/sheet.tsx](src/components/ui/sheet.tsx)         | Resolve `DialogClose`       |
| ShowMore         | Pending | —                  | [src/components/ui/show-more.tsx](src/components/ui/show-more.tsx) | —                           |
| SidebarProvider  | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx)     | —                           |

### Batch 50

| Component           | Status  | Paper component ID | Source file                                                    | Check before import |
| ------------------- | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| Sidebar             | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarHeader       | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarFooter       | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarContent      | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarSectionGroup | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |

### Batch 51

| Component      | Status  | Paper component ID | Source file                                                    | Check before import |
| -------------- | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| SidebarSection | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarItem    | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarBadge   | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarLink    | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarInset   | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |

### Batch 52

| Component                | Status  | Paper component ID | Source file                                                    | Check before import |
| ------------------------ | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| SidebarDisclosureGroup   | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarDisclosure        | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarDisclosureTrigger | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarDisclosurePanel   | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarSeparator         | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |

### Batch 53

| Component          | Status  | Paper component ID | Source file                                                    | Check before import |
| ------------------ | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| SidebarTrigger     | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarRail        | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarLabel       | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarNav         | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarMenuTrigger | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |

### Batch 54

| Component          | Status  | Paper component ID | Source file                                                    | Check before import |
| ------------------ | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| SidebarTree        | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarTreeItem    | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarTreeContent | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarTreeLink    | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |
| SidebarTreeLabel   | Pending | —                  | [src/components/ui/sidebar.tsx](src/components/ui/sidebar.tsx) | —                   |

### Batch 55

| Component    | Status  | Paper component ID | Source file                                                      | Check before import |
| ------------ | ------- | ------------------ | ---------------------------------------------------------------- | ------------------- |
| Skeleton     | Pending | —                  | [src/components/ui/skeleton.tsx](src/components/ui/skeleton.tsx) | —                   |
| SliderGroup  | Pending | —                  | [src/components/ui/slider.tsx](src/components/ui/slider.tsx)     | —                   |
| Slider       | Pending | —                  | [src/components/ui/slider.tsx](src/components/ui/slider.tsx)     | —                   |
| SliderOutput | Pending | —                  | [src/components/ui/slider.tsx](src/components/ui/slider.tsx)     | —                   |
| SliderThumb  | Pending | —                  | [src/components/ui/slider.tsx](src/components/ui/slider.tsx)     | —                   |

### Batch 56

| Component       | Status  | Paper component ID | Source file                                                    | Check before import |
| --------------- | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| SliderTrack     | Pending | —                  | [src/components/ui/slider.tsx](src/components/ui/slider.tsx)   | —                   |
| SliderFill      | Pending | —                  | [src/components/ui/slider.tsx](src/components/ui/slider.tsx)   | —                   |
| Snippet         | Pending | —                  | [src/components/ui/snippet.tsx](src/components/ui/snippet.tsx) | —                   |
| SnippetTabsList | Pending | —                  | [src/components/ui/snippet.tsx](src/components/ui/snippet.tsx) | —                   |
| SnippetTab      | Pending | —                  | [src/components/ui/snippet.tsx](src/components/ui/snippet.tsx) | —                   |

### Batch 57

| Component        | Status  | Paper component ID | Source file                                                    | Check before import |
| ---------------- | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| SnippetTabPanels | Pending | —                  | [src/components/ui/snippet.tsx](src/components/ui/snippet.tsx) | Resolve `TabPanels` |
| SnippetTabPanel  | Pending | —                  | [src/components/ui/snippet.tsx](src/components/ui/snippet.tsx) | —                   |
| SwitchField      | Pending | —                  | [src/components/ui/switch.tsx](src/components/ui/switch.tsx)   | —                   |
| Switch           | Pending | —                  | [src/components/ui/switch.tsx](src/components/ui/switch.tsx)   | —                   |
| Root             | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx)     | —                   |

### Batch 58

| Component     | Status  | Paper component ID | Source file                                                | Check before import |
| ------------- | ------- | ------------------ | ---------------------------------------------------------- | ------------------- |
| Table         | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| ColumnResizer | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| TableBody     | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| TableColumn   | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| TableHeader   | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |

### Batch 59

| Component   | Status  | Paper component ID | Source file                                                | Check before import |
| ----------- | ------- | ------------------ | ---------------------------------------------------------- | ------------------- |
| TableRow    | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| TableCell   | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| TableFooter | Pending | —                  | [src/components/ui/table.tsx](src/components/ui/table.tsx) | —                   |
| Tabs        | Pending | —                  | [src/components/ui/tabs.tsx](src/components/ui/tabs.tsx)   | —                   |
| TabList     | Pending | —                  | [src/components/ui/tabs.tsx](src/components/ui/tabs.tsx)   | —                   |

### Batch 60

| Component     | Status  | Paper component ID | Source file                                                        | Check before import |
| ------------- | ------- | ------------------ | ------------------------------------------------------------------ | ------------------- |
| TabScrollArea | Pending | —                  | [src/components/ui/tabs.tsx](src/components/ui/tabs.tsx)           | —                   |
| Tab           | Pending | —                  | [src/components/ui/tabs.tsx](src/components/ui/tabs.tsx)           | —                   |
| TabPanels     | Pending | —                  | [src/components/ui/tabs.tsx](src/components/ui/tabs.tsx)           | —                   |
| TabPanel      | Pending | —                  | [src/components/ui/tabs.tsx](src/components/ui/tabs.tsx)           | —                   |
| TagField      | Pending | —                  | [src/components/ui/tag-field.tsx](src/components/ui/tag-field.tsx) | —                   |

### Batch 61

| Component | Status  | Paper component ID | Source file                                                          | Check before import |
| --------- | ------- | ------------------ | -------------------------------------------------------------------- | ------------------- |
| TagGroup  | Pending | —                  | [src/components/ui/tag-group.tsx](src/components/ui/tag-group.tsx)   | —                   |
| TagList   | Pending | —                  | [src/components/ui/tag-group.tsx](src/components/ui/tag-group.tsx)   | —                   |
| Tag       | Pending | —                  | [src/components/ui/tag-group.tsx](src/components/ui/tag-group.tsx)   | —                   |
| TextField | Pending | —                  | [src/components/ui/text-field.tsx](src/components/ui/text-field.tsx) | —                   |
| Text      | Pending | —                  | [src/components/ui/text.tsx](src/components/ui/text.tsx)             | —                   |

### Batch 62

| Component | Status  | Paper component ID | Source file                                                          | Check before import |
| --------- | ------- | ------------------ | -------------------------------------------------------------------- | ------------------- |
| TextLink  | Pending | —                  | [src/components/ui/text.tsx](src/components/ui/text.tsx)             | —                   |
| Strong    | Pending | —                  | [src/components/ui/text.tsx](src/components/ui/text.tsx)             | —                   |
| Code      | Pending | —                  | [src/components/ui/text.tsx](src/components/ui/text.tsx)             | —                   |
| Textarea  | Pending | —                  | [src/components/ui/textarea.tsx](src/components/ui/textarea.tsx)     | —                   |
| TimeField | Pending | —                  | [src/components/ui/time-field.tsx](src/components/ui/time-field.tsx) | —                   |

### Batch 63

| Component       | Status               | Paper component ID | Source file                                                              | Check before import |
| --------------- | -------------------- | ------------------ | ------------------------------------------------------------------------ | ------------------- |
| TimeInput       | Pending              | —                  | [src/components/ui/time-field.tsx](src/components/ui/time-field.tsx)     | Resolve `DateInput` |
| Toast           | Pending              | —                  | [src/components/ui/toast.tsx](src/components/ui/toast.tsx)               | —                   |
| ToggleGroup     | Pending verification | `CaB`              | [src/components/ui/toggle-group.tsx](src/components/ui/toggle-group.tsx) | Verify in place     |
| ToggleGroupItem | Pending verification | `CaA`              | [src/components/ui/toggle-group.tsx](src/components/ui/toggle-group.tsx) | Verify in place     |
| Toggle          | Pending verification | `Ca8`              | [src/components/ui/toggle.tsx](src/components/ui/toggle.tsx)             | Verify in place     |

### Batch 64

| Component        | Status  | Paper component ID | Source file                                                    | Check before import               |
| ---------------- | ------- | ------------------ | -------------------------------------------------------------- | --------------------------------- |
| Toolbar          | Pending | —                  | [src/components/ui/toolbar.tsx](src/components/ui/toolbar.tsx) | —                                 |
| ToolbarGroup     | Pending | —                  | [src/components/ui/toolbar.tsx](src/components/ui/toolbar.tsx) | —                                 |
| ToolbarItem      | Pending | —                  | [src/components/ui/toolbar.tsx](src/components/ui/toolbar.tsx) | —                                 |
| ToolbarSeparator | Pending | —                  | [src/components/ui/toolbar.tsx](src/components/ui/toolbar.tsx) | —                                 |
| TooltipTrigger   | Pending | —                  | [src/components/ui/tooltip.tsx](src/components/ui/tooltip.tsx) | Resolve `TooltipTriggerPrimitive` |

### Batch 65

| Component   | Status  | Paper component ID | Source file                                                    | Check before import |
| ----------- | ------- | ------------------ | -------------------------------------------------------------- | ------------------- |
| Tooltip     | Pending | —                  | [src/components/ui/tooltip.tsx](src/components/ui/tooltip.tsx) | —                   |
| Tracker     | Pending | —                  | [src/components/ui/tracker.tsx](src/components/ui/tracker.tsx) | —                   |
| Tree        | Pending | —                  | [src/components/ui/tree.tsx](src/components/ui/tree.tsx)       | —                   |
| TreeItem    | Pending | —                  | [src/components/ui/tree.tsx](src/components/ui/tree.tsx)       | —                   |
| TreeContent | Pending | —                  | [src/components/ui/tree.tsx](src/components/ui/tree.tsx)       | —                   |

### Batch 66

| Component     | Status  | Paper component ID | Source file                                              | Check before import |
| ------------- | ------- | ------------------ | -------------------------------------------------------- | ------------------- |
| TreeIndicator | Pending | —                  | [src/components/ui/tree.tsx](src/components/ui/tree.tsx) | —                   |
