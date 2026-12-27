// Unsplash photos for cafés without their own. Drinks and food only: a stock photo of a room would pass for the café.
const PHOTOS = {
  filter: [
    "1758387941825-a6ecaec9c14d",
    "1757918391899-1341f7b285fb",
    "1767631086964-75c934aa2400",
    "1738986589434-44bff14c0e80",
    "1567411544047-e0cc53fe5940",
    "1511920170033-f8396924c348",
    "1514432324607-a09d9b4aefdd",
    "1524350876685-274059332603",
    "1459755486867-b55449bb39ff",
    "1447933601403-0c6688de566e",
    "1522992319-0365e5f11656",
    "1493925410384-84f842e616fb",
    "1494314671902-399b18174975",
  ],
  tea: [
    "1693302050215-66ae33076745",
    "1625033405953-f20401c7d848",
    "1683533699004-7f6b9e5a073f",
    "1630748662359-40a2105640c7",
    "1583836632332-53825ce55a03",
    "1761483281417-778013dc0177",
    "1619581073186-5b4ae1b0caad",
    "1732519970445-8f2d6998961f",
    "1646294567230-b56cb0cd1f5b",
    "1661499102718-aebb4886a0bc",
    "1559275117-d096eb5d85b2",
    "1792143663827-c77f1c1f2d71",
    "1786161320176-96236ee66981",
    "1720875733075-fd8494df7908",
    "1579622306443-7c6a19997a9a",
    "1708194245532-aeb677ce4bd4",
    "1576092768241-dec231879fc3",
    "1558160074-4d7d8bdf4256",
    "1571934811356-5cc061b6821f",
  ],
  bakery: [
    "1608198093002-ad4e005484ec",
    "1555507036-ab1f4038808a",
    "1565958011703-44f9829ba187",
    "1578985545062-69928b1d9587",
    "1563729784474-d77dbb933a9e",
    "1549931319-a545dcf3bc73",
    "1534432182912-63863115e106",
    "1509365465985-25d11c17e812",
    "1586985289688-ca3cf47d3e6e",
    "1499636136210-6f4ee915583e",
    "1464349095431-e9a21285b5f3",
    "1607958996333-41aef7caefaa",
    "1568254183919-78a4f43a2877",
    "1509440159596-0249088772ff",
    "1558961363-fa8fdf82db35",
  ],
  coffee: [
    "1507133750040-4a8f57021571",
    "1497935586351-b67a49e012bf",
    "1509042239860-f550ce710b93",
    "1511920170033-f8396924c348",
    "1541167760496-1628856ab772",
    "1504753793650-d4a2b783c15e",
    "1461023058943-07fcbe16d735",
    "1593443320739-77f74939d0da",
    "1495474472287-4d71bcdd2085",
    "1485808191679-5f86510681a2",
    "1610889556528-9a770e32642f",
    "1514432324607-a09d9b4aefdd",
    "1498804103079-a6351b050096",
    "1517701604599-bb29b565090c",
    "1572442388796-11668a67e53d",
    "1524350876685-274059332603",
    "1502462041640-b3d7e50d0662",
    "1512568400610-62da28bc8a13",
    "1459755486867-b55449bb39ff",
    "1447933601403-0c6688de566e",
    "1522992319-0365e5f11656",
    "1500353391678-d7b57979d6d2",
    "1518057111178-44a106bad636",
    "1494314671902-399b18174975",
    "1587080413959-06b859fb107d",
    "1504630083234-14187a9df0f5",
    "1497515114629-f71d768fd07c",
  ],
  cafe: [
    "1507133750040-4a8f57021571",
    "1565958011703-44f9829ba187",
    "1541167760496-1628856ab772",
    "1525351484163-7529414344d8",
    "1504753793650-d4a2b783c15e",
    "1593443320739-77f74939d0da",
    "1541519227354-08fa5d50c44d",
    "1517701604599-bb29b565090c",
    "1544787219-7f47ccb76574",
    "1567620905732-2d1ec7ab7445",
    "1509042239860-f550ce710b93",
    "1528735602780-2552fd46c7af",
    "1572442388796-11668a67e53d",
    "1571877227200-a0d98ea607e9",
    "1461023058943-07fcbe16d735",
    "1484723091739-30a097e8f929",
    "1485808191679-5f86510681a2",
    "1499636136210-6f4ee915583e",
    "1557142046-c704a3adf364",
    "1502462041640-b3d7e50d0662",
    "1533089860892-a7c6f0a88666",
    "1551024601-bec78aea704b",
    "1500353391678-d7b57979d6d2",
    "1563805042-7684c019e1cb",
    "1504630083234-14187a9df0f5",
    "1607958996333-41aef7caefaa",
    "1587080413959-06b859fb107d",
    "1558961363-fa8fdf82db35",
    "1601050690294-397f3c324515",
  ],
};

const FILTER = /filter|kaapi|kappi|degree|karup+atti|leo coffee|cothas|coffee house|madras coffee/i;
const TEA = /cha+[iy]|thenir|\btea\b(?! leaf)/i;

export function photoKind(name: string, kind: string): keyof typeof PHOTOS {
  if (FILTER.test(name)) return "filter";
  if (kind === "Tea" || TEA.test(name)) return "tea";
  if (kind === "Bakery") return "bakery";
  return kind === "Coffee shop" ? "coffee" : "cafe";
}

export const isStandIn = (image: string) => image.startsWith("https://images.unsplash.com/");

// Hands out photos in turn, and repeats one within a neighbourhood only when that kind has run out.
export function createStandIns() {
  const turns: Record<string, number> = {};
  const used: Record<string, Set<number>> = {};
  return (name: string, kind: string, area: string) => {
    const group = photoKind(name, kind);
    const photos = PHOTOS[group];
    const seen = (used[`${area} ${group}`] ??= new Set());
    if (seen.size === photos.length) seen.clear();
    let index = (turns[group] = (turns[group] ?? -1) + 1) % photos.length;
    while (seen.has(index)) index = (index + 1) % photos.length;
    seen.add(index);
    return `https://images.unsplash.com/photo-${photos[index]}?w=900&q=80`;
  };
}
