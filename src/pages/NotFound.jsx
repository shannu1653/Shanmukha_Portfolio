import React from 'react'
import { InkButton, PageHeader } from '@/components/editorial/EditorialUI'

export default function NotFound() {
  return (
    <section className='ed-page' id='not-found'>
      <div className='ed-wrap'>
        <PageHeader
          role='Error 404'
          firstWord='Page'
          restTitle='Not Found'
          description='The page you requested does not exist or may have been moved.'
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <InkButton label='Back to Home' to='/' icon='right' />
          <InkButton label='View Projects' to='/projects' icon='up-right' />
        </div>
      </div>
    </section>
  )
}
