import { afterPatch, fakeRenderComponent, findModuleByExport, MenuItem, Navigation } from '@decky/ui';
import { cloneElement, isValidElement, type FC } from 'react';

import t from '../utils/i18n';

const artworkItemKey = 'sgdb-change-artwork';

const contextMenuPatch = (LibraryContextMenu: any) => {
  const prototype = LibraryContextMenu?.prototype;
  if (typeof prototype?.BuildManageSubmenu !== 'function') return;

  // Home and Library both build this submenu with the selected game's overview.
  return afterPatch(prototype, 'BuildManageSubmenu', ([apps], submenu) => {
    const appid = apps?.length === 1 ? apps[0]?.appid : undefined;
    if (!appid || !isValidElement<{ children?: any }>(submenu)) return submenu;

    const items = [submenu.props.children].flat(Infinity)
      .filter((item) => item?.key !== artworkItemKey);
    // The privacy row is rendered by a Steam component that can hide itself.
    const privacyIndex = items.findIndex((item) =>
      item?.props?.rgApps === apps && item.type?.toString().includes('MarkAsPrivate')
    );
    const insertAt = privacyIndex === -1 ? items.length : privacyIndex + 1;

    items.splice(insertAt, 0, (
      <MenuItem key={artworkItemKey} onSelected={() => Navigation.Navigate(`/steamgriddb/${appid}`)}>
        {t('ACTION_CHANGE_ARTWORK', 'Change Artwork...')}
      </MenuItem>
    ));
    return cloneElement(submenu, undefined, items);
  });
};

const hasManageSubmenu = (component: any) =>
  typeof component?.prototype?.BuildManageSubmenu === 'function';

const menuExports = findModuleByExport(hasManageSubmenu);
const wrapperExports = menuExports ? undefined : findModuleByExport(
  (component) => component?.toString?.().includes('().LibraryContextMenu')
);
const wrapper = Object.values(wrapperExports ?? {}).find(
  (component) => component?.toString?.().includes('navigator:')
) as FC | undefined;

export const LibraryContextMenu = Object.values(menuExports ?? {}).find(hasManageSubmenu)
  ?? (wrapper ? fakeRenderComponent(wrapper)?.type : undefined);

export default contextMenuPatch;
