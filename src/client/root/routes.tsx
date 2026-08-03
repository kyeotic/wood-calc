import { Route, Router } from '@solidjs/router'
import { Component, JSX } from 'solid-js'
import CalculatorsPage from '../calculators/CalculatorsPage'

export const HOME = '/'

export function Routes(props: { root: Component }): JSX.Element {
  return (
    <Router root={props.root}>
      <Route path={HOME} component={CalculatorsPage} />
    </Router>
  )
}
