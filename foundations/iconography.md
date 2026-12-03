<!-- Texto trasladado sin cambios desde la sección «Iconography» del README original del Design System (archive/artifact-snapshot-2026-12-02/project/README.md). -->

# Iconography


- Lucide is the default icon set: 24px grid, 2px stroke, `currentColor`. In code, use `lucide-react`. Size icons with `size-3` to `size-6` (16px inside default controls, 12px in xs/sm buttons and badges).
- The `Icons` asset group holds the 53 Lucide icons the components use, exported from the file.
- The file also carries full [Lucide](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=135-2), [Tabler](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=642-97), [HugeIcons](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1361-5869), [Phosphor](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1528-9) and [Remix](https://www.figma.com/design/tikmdDrWqXxSRxheDv8vOz/VDP-_-System?node-id=1603-3) libraries. The kit's plugin can swap the whole file to one of them; if a project does, use that set consistently.
- Put `data-icon="inline-start"` or `"inline-end"` on an icon or spinner inside a Button or Badge so spacing is right.
- There is no logo: VDP System is a kit, not a brand mark. Set the name in plain Inter.
