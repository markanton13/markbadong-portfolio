import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { featuredProjects } from '../src/data/projects.js'
import { clientStudioScope, markverseProjectStatus } from '../src/data/markverseContent.js'

const project = featuredProjects.find(({ slug }) => slug === 'childcare-culture')
assert.ok(project, 'CCC&C must have one approved project record.')
assert.equal(featuredProjects.filter(({ slug }) => slug === 'childcare-culture').length, 1)
assert.equal(project.externalUrl, 'https://childcarecultureco.com/')
assert.match(project.summary, /nine-page website.*GoHighLevel/u)
assert.equal(markverseProjectStatus['childcare-culture'].status, 'Owner-confirmed GHL case study')
assert.equal(clientStudioScope.website, 'https://childcarecultureco.com/')
assert.match(clientStudioScope.summary, /nine-page v2 website.*shared assets/u)
assert.equal('workstreams' in clientStudioScope, false)

const component = await readFile(new URL('../src/components/markverse/ClientStudioSection.jsx', import.meta.url), 'utf8')
const ledger = await readFile(new URL('../workers/ask-mark/PHASE-5E-OWNER-APPROVAL-LEDGER.md', import.meta.url), 'utf8')
assert.match(component, /childcarecultureco\.com/u)
assert.match(ledger, /Written client permission evidence is \*\*unverified\*\*/u)
assert.match(ledger, /receives no new record/u)
assert.match(ledger, /Expanded owner authorization recorded 2026-11-28/u)

console.log('CCC&C approval-scope checks passed: expanded owner-confirmed inventory; written client permission evidence remains unverified.')
