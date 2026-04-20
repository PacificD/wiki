# Software Engineering

```base
filters:
  and:
    - 'file.ext == "md"'
    - 'subjects.contains(this)'
    - 'file.path != this.file.path'
views:
  - type: table
    name: Notes
    properties:
      file.name:
        displayName: Title
      categories:
        displayName: Category
      status:
        displayName: Status
      date:
        displayName: Date
    order:
      - date
      - file.name
```
