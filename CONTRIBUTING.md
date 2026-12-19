# Contributing to the Rushdun landing page

Thank you for helping. This is the Rushdun landing page. It is licensed under AGPL-3.0-or-later; see [LICENSE](LICENSE).

## Maintainer

Open and community-driven. Anyone willing to contribute is invited to step in: review pull requests, triage issues, or take on an area such as a vehicle class. Say so in an issue and start.

## Reviewer

Per pull request, by convention: the contributor with the most lines contributed to the files a pull request changes acts as the default reviewer. This puts review with whoever already has the most context. Find them with:

```sh
git blame --line-porcelain -- <file> | sed -n 's/^author //p' | sort | uniq -c | sort -rn
```

If that person is the author of the pull request, the contributor with the next most lines reviews.


## Contributor licence agreement

To keep this page usable everywhere Rushdun uses it, each contribution comes with this agreement:

1. You keep the copyright in your contribution.
2. You grant Abdul, Hashim a perpetual, worldwide, irrevocable, royalty-free right to use, copy, modify, relicense and distribute your contribution, alone or as part of other works, including proprietary ones.
3. You confirm the contribution is your own work, or that you have the right to give it under these terms, and that it does not copy anyone else's design or trademark.
4. Your contribution is also available to everyone under AGPL-3.0-or-later, like the rest of this repository.

You accept the agreement by adding this line to each commit (`git commit -s` adds it):

```
Signed-off-by: Your Name <your@email>
```

or by commenting on your first pull request: "I accept the contributor licence agreement in CONTRIBUTING.md."

This summary is not legal advice.

## Terms of use

The site's content and the output of the Rushdun apps are covered by the [terms of use](terms.html): using them to train, fine-tune or evaluate machine-learning or AI models, or to build datasets for them, is not permitted under the Rushdun terms of use. The terms do not limit the rights AGPL-3.0-or-later gives you in the code.
