# Team git identities (local only, not committed)

This file is listed in `.gitignore`. It stays on this machine.

All commits are made from this machine, under each team member's name and university email.

| # | Name | Git `user.name` | Git `user.email` |
|---|------|-----------------|------------------|
| 1 | Maksym Krokhmaliuk | `Maksym Krokhmaliuk` | `maksym.krokhmaliuk@student.uj.edu.pl` |
| 2 | Sergiusz Żarski | `Sergiusz Żarski` | `sergiusz.zarski@student.uj.edu.pl` |
| 3 | Hubert Bzdyra | `Hubert Bzdyra` | `hubert.bzdyra@student.uj.edu.pl` |

## Committing as a team member

Pass the author's identity to the commit itself, so the repository config never has to change:

```bash
# Maksym
git -c user.name="Maksym Krokhmaliuk" -c user.email="maksym.krokhmaliuk@student.uj.edu.pl" commit -m "…"

# Sergiusz
git -c user.name="Sergiusz Żarski" -c user.email="sergiusz.zarski@student.uj.edu.pl" commit -m "…"

# Hubert
git -c user.name="Hubert Bzdyra" -c user.email="hubert.bzdyra@student.uj.edu.pl" commit -m "…"
```

Each person commits only the files of their own section (see the work plan in `README.md`).

Check the author of recent commits:

```bash
git log --format='%h %an <%ae> %s'
```

## Pushing

Every push goes through the `MaksKroha` SSH key, whoever the commit author is. GitHub takes the author from the commit email. A commit is linked to a GitHub profile only if that email is added and verified on the person's GitHub account. Otherwise the commit shows the name with no profile link.

The global git identity on this machine is `Maksym <maxim.krokhmaliuk@gmail.com>`. A commit made without the `-c` flags gets that identity.
