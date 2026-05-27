import { Accounts } from "./components/Accounts";
import { Aside } from "./components/Aside";
import Card from "./components/Card";
import { Container } from "./components/container";
import { DailyBudget } from "./components/DailyBudget";
import { Main } from "./components/Main";
import { Savings } from "./components/savings";
import { Searchinput } from "./components/Searchinput";
import { Transection } from "./components/Transection";
import { Typograph } from "./components/Typograph";

function App() {
  return (
    <Container>
      <div className="bg-neutral-background min-h-screen">
        <Aside />
      </div>
      <Main>
        <Searchinput />
        <div className="flex flex-col gap-2">
          <Typograph variant="h1">Olá, Henrique!</Typograph>
          <Typograph>Veja como estão suas finanças hoje.</Typograph>
        </div>
        <section className="grid grid-cols-2 items-stretch gap-6">
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>
              <DailyBudget value="200" />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Progresso da meta financeira</Card.Header>
            <Card.Body>
              <Savings />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Movimentação financeira</Card.Header>
            <Card.Body>
              <Transection />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Minhas contas</Card.Header>
            <Card.Body>
              <Accounts />
            </Card.Body>
          </Card>
        </section>
      </Main>
    </Container>
  );
}

export default App;
