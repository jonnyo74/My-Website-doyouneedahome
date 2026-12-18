import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildVideoSchema, isIsoDateTime, type IsoDateTime } from './videoSchema.ts'

const video = {
  id: 'abc',
  title: 'T',
  description: 'D',
  durationSeconds: 70,
  uploadDate: '2025-12-18T13:56:10-05:00' as IsoDateTime,
}

test('accepts datetimes that carry a timezone', () => {
  for (const ok of ['2025-12-18T13:56:10-05:00', '2026-10-15T14:35:51-04:00', '2026-10-15T18:35:51Z']) {
    assert.equal(isIsoDateTime(ok), true, ok)
  }
})

test('rejects date-only, zone-less and impossible values', () => {
  for (const bad of ['2025-12-18', '2025-12-18T13:56:10', '2025-02-30T10:00:00-05:00', '2025-12-18T25:00:00-05:00', '']) {
    assert.equal(isIsoDateTime(bad), false, bad)
    assert.throws(() => buildVideoSchema({ ...video, uploadDate: bad as IsoDateTime }))
  }
})

test('emits the required VideoObject properties and no watch-page contentUrl', () => {
  const schema = buildVideoSchema(video)
  assert.equal(schema.uploadDate, video.uploadDate)
  assert.equal(schema.duration, 'PT1M10S')
  assert.ok(schema.name && schema.description && schema.thumbnailUrl[0] && schema.embedUrl)
  assert.equal('contentUrl' in schema, false)
})
