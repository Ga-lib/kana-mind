import type { Level } from '..'
import type { GGroup } from './types'
import { N5 } from './n5'
import { N4 } from './n4'
import { N3A } from './n3a'
import { N3B } from './n3b'
import { N3C } from './n3c'
import { N2A } from './n2a'
import { N2B } from './n2b'
import { N2C } from './n2c'
import { ORDERS } from './orders'

export type { GGroup, GPoint } from './types'

const withOrders = (level: Level, groups: GGroup[]): GGroup[] =>
  groups.map((g) => ({ ...g, pts: g.pts.map((p) => (p.o ? p : { ...p, o: ORDERS[`${level}|${p.p}`] })) }))

export const GRAMMAR: Record<Level, GGroup[]> = {
  n5: withOrders('n5', N5),
  n4: withOrders('n4', N4),
  n3: withOrders('n3', [...N3A, ...N3B, ...N3C]),
  n2: withOrders('n2', [...N2A, ...N2B, ...N2C]),
}
